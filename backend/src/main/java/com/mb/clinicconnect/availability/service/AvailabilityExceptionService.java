package com.mb.clinicconnect.availability.service;

import com.mb.clinicconnect.availability.dto.AvailabilityExceptionResponse;
import com.mb.clinicconnect.availability.dto.CreateAvailabilityExceptionRequest;
import com.mb.clinicconnect.availability.dto.UpdateAvailabilityExceptionRequest;
import com.mb.clinicconnect.availability.entity.AvailabilityException;
import com.mb.clinicconnect.availability.repository.AvailabilityExceptionRepository;
import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.user.entity.User;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AvailabilityExceptionService {

    private final EntityFinder entityFinder;
    private final AvailabilityExceptionRepository availabilityExceptionRepository;

    @Transactional
    public AvailabilityExceptionResponse createAvailabilityException(
            String email,
            Long clinicId,
            CreateAvailabilityExceptionRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        DoctorClinic doctorClinic = entityFinder.getDoctorClinicByClinicIdAndDoctor(clinicId, doctor);
        ConsultationType consultationType = resolveConsultationType(request.consultationTypeId(), doctorClinic);

        validateNoOverlap(doctorClinic, consultationType, request.startDateTime(), request.endDateTime());

        AvailabilityException availabilityException = AvailabilityException.builder()
                .doctorClinic(doctorClinic)
                .consultationType(consultationType)
                .startDatetime(request.startDateTime())
                .endDatetime(request.endDateTime())
                .type(request.type())
                .reason(request.reason())
                .build();

        AvailabilityException savedAvailabilityException =
                availabilityExceptionRepository.save(availabilityException);
        return toResponse(savedAvailabilityException);
    }

    @Transactional(readOnly = true)
    public List<AvailabilityExceptionResponse> getAvailabilityExceptions(String email, Long clinicId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        DoctorClinic doctorClinic = entityFinder.getDoctorClinicByClinicIdAndDoctor(clinicId, doctor);

        return availabilityExceptionRepository.findAllByDoctorClinicOrderByStartDatetimeAsc(doctorClinic).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public AvailabilityExceptionResponse updateAvailabilityException(
            String email,
            Long exceptionId,
            UpdateAvailabilityExceptionRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        AvailabilityException availabilityException =
                entityFinder.getAvailabilityExceptionByIdAndDoctor(exceptionId, doctor);
        DoctorClinic doctorClinic = availabilityException.getDoctorClinic();
        ConsultationType consultationType = resolveConsultationType(request.consultationTypeId(), doctorClinic);

        validateNoOverlapExcludingCurrentException(
                doctorClinic,
                consultationType,
                request.startDateTime(),
                request.endDateTime(),
                availabilityException.getId()
        );

        availabilityException.setConsultationType(consultationType);
        availabilityException.setStartDatetime(request.startDateTime());
        availabilityException.setEndDatetime(request.endDateTime());
        availabilityException.setType(request.type());
        availabilityException.setReason(request.reason());

        AvailabilityException savedAvailabilityException =
                availabilityExceptionRepository.save(availabilityException);
        return toResponse(savedAvailabilityException);
    }

    @Transactional
    public void deleteAvailabilityException(String email, Long exceptionId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        AvailabilityException availabilityException =
                entityFinder.getAvailabilityExceptionByIdAndDoctor(exceptionId, doctor);

        availabilityExceptionRepository.delete(availabilityException);
    }

    private ConsultationType resolveConsultationType(Long consultationTypeId, DoctorClinic doctorClinic) {
        if (consultationTypeId == null) {
            return null;
        }

        ConsultationType consultationType = entityFinder.getConsultationTypeByIdAndDoctor(
                consultationTypeId,
                doctorClinic.getDoctor()
        );

        if (!consultationType.getDoctorClinic().getId().equals(doctorClinic.getId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Consultation type not found");
        }

        return consultationType;
    }

    private void validateNoOverlap(
            DoctorClinic doctorClinic,
            ConsultationType consultationType,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime
    ) {
        boolean overlaps = availabilityExceptionRepository.existsOverlappingException(
                doctorClinic,
                consultationType,
                startDateTime,
                endDateTime
        );

        if (overlaps) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Availability exception overlaps with an existing exception"
            );
        }
    }

    private void validateNoOverlapExcludingCurrentException(
            DoctorClinic doctorClinic,
            ConsultationType consultationType,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime,
            Long excludedExceptionId
    ) {
        boolean overlaps = availabilityExceptionRepository.existsOverlappingExceptionExcludingId(
                doctorClinic,
                consultationType,
                startDateTime,
                endDateTime,
                excludedExceptionId
        );

        if (overlaps) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Availability exception overlaps with an existing exception"
            );
        }
    }

    private AvailabilityExceptionResponse toResponse(AvailabilityException availabilityException) {
        ConsultationType consultationType = availabilityException.getConsultationType();

        return AvailabilityExceptionResponse.builder()
                .id(availabilityException.getId())
                .consultationTypeId(consultationType == null ? null : consultationType.getId())
                .consultationTypeName(consultationType == null ? null : consultationType.getName())
                .startDateTime(availabilityException.getStartDatetime())
                .endDateTime(availabilityException.getEndDatetime())
                .type(availabilityException.getType())
                .reason(availabilityException.getReason())
                .build();
    }
}
