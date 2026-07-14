package com.mb.clinicconnect.consultation.service;

import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.consultation.dto.ConsultationTypeResponse;
import com.mb.clinicconnect.consultation.dto.CreateConsultationTypeRequest;
import com.mb.clinicconnect.consultation.dto.UpdateConsultationTypeRequest;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.consultation.repository.ConsultationTypeRepository;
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
public class ConsultationTypeService {

    private final EntityFinder entityFinder;
    private final ConsultationTypeRepository consultationTypeRepository;

    @Transactional
    public ConsultationTypeResponse createConsultationType(
            String email,
            Long clinicId,
            CreateConsultationTypeRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        DoctorClinic doctorClinic = entityFinder.getDoctorClinicByClinicIdAndDoctor(clinicId, doctor);

        validateNameIsAvailable(doctorClinic, request.name(), null);

        LocalDateTime now = LocalDateTime.now();
        ConsultationType consultationType = ConsultationType.builder()
                .doctorClinic(doctorClinic)
                .name(request.name())
                .fee(request.fee())
                .slotDurationMinutes(request.slotDurationMinutes())
                .description(request.description())
                .createdAt(now)
                .updatedAt(now)
                .build();

        ConsultationType savedConsultationType = consultationTypeRepository.save(consultationType);
        return toResponse(savedConsultationType);
    }

    @Transactional(readOnly = true)
    public List<ConsultationTypeResponse> getConsultationTypes(String email, Long clinicId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        DoctorClinic doctorClinic = entityFinder.getDoctorClinicByClinicIdAndDoctor(clinicId, doctor);

        return consultationTypeRepository.findAllByDoctorClinicOrderByNameAsc(doctorClinic).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public ConsultationTypeResponse updateConsultationType(
            String email,
            Long consultationTypeId,
            UpdateConsultationTypeRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        ConsultationType consultationType = entityFinder.getConsultationTypeByIdAndDoctor(consultationTypeId, doctor);

        validateNameIsAvailable(consultationType.getDoctorClinic(), request.name(), consultationType.getId());

        consultationType.setName(request.name());
        consultationType.setFee(request.fee());
        consultationType.setSlotDurationMinutes(request.slotDurationMinutes());
        consultationType.setDescription(request.description());
        consultationType.setUpdatedAt(LocalDateTime.now());

        ConsultationType savedConsultationType = consultationTypeRepository.save(consultationType);
        return toResponse(savedConsultationType);
    }

    @Transactional
    public void deleteConsultationType(String email, Long consultationTypeId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        ConsultationType consultationType = entityFinder.getConsultationTypeByIdAndDoctor(consultationTypeId, doctor);

        consultationTypeRepository.delete(consultationType);
    }

    private void validateNameIsAvailable(DoctorClinic doctorClinic, String name, Long currentConsultationTypeId) {
        boolean nameExists = currentConsultationTypeId == null
                ? consultationTypeRepository.existsByDoctorClinicAndNameIgnoreCase(doctorClinic, name)
                : consultationTypeRepository.existsByDoctorClinicAndNameIgnoreCaseAndIdNot(
                        doctorClinic,
                        name,
                        currentConsultationTypeId
                );

        if (nameExists) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Consultation type name already exists for this clinic"
            );
        }
    }

    private ConsultationTypeResponse toResponse(ConsultationType consultationType) {
        return ConsultationTypeResponse.builder()
                .id(consultationType.getId())
                .name(consultationType.getName())
                .fee(consultationType.getFee())
                .slotDurationMinutes(consultationType.getSlotDurationMinutes())
                .description(consultationType.getDescription())
                .build();
    }
}
