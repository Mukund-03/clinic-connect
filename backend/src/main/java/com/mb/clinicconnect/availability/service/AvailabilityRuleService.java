package com.mb.clinicconnect.availability.service;

import com.mb.clinicconnect.availability.dto.AvailabilityRuleResponse;
import com.mb.clinicconnect.availability.dto.CreateAvailabilityRuleRequest;
import com.mb.clinicconnect.availability.dto.UpdateAvailabilityRuleRequest;
import com.mb.clinicconnect.availability.entity.AvailabilityRule;
import com.mb.clinicconnect.availability.repository.AvailabilityRuleRepository;
import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.consultation.entity.ConsultationType;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.entity.DoctorClinic;
import com.mb.clinicconnect.user.entity.User;
import java.time.DayOfWeek;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AvailabilityRuleService {

    private final EntityFinder entityFinder;
    private final AvailabilityRuleRepository availabilityRuleRepository;

    @Transactional
    public AvailabilityRuleResponse createAvailabilityRule(
            String email,
            Long clinicId,
            CreateAvailabilityRuleRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        DoctorClinic doctorClinic = entityFinder.getDoctorClinicByClinicIdAndDoctor(clinicId, doctor);
        ConsultationType consultationType = getConsultationTypeForDoctorClinic(request.consultationTypeId(), doctorClinic);

        Short dayOfWeek = toDatabaseDayOfWeek(request.dayOfWeek());
        validateNoOverlap(doctorClinic, dayOfWeek, request.startTime(), request.endTime());

        AvailabilityRule availabilityRule = AvailabilityRule.builder()
                .doctorClinic(doctorClinic)
                .consultationType(consultationType)
                .dayOfWeek(dayOfWeek)
                .startTime(request.startTime())
                .endTime(request.endTime())
                .build();

        AvailabilityRule savedAvailabilityRule = availabilityRuleRepository.save(availabilityRule);
        return toResponse(savedAvailabilityRule);
    }

    @Transactional(readOnly = true)
    public List<AvailabilityRuleResponse> getAvailabilityRules(String email, Long clinicId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        DoctorClinic doctorClinic = entityFinder.getDoctorClinicByClinicIdAndDoctor(clinicId, doctor);

        return availabilityRuleRepository.findAllByDoctorClinicOrderByDayOfWeekAscStartTimeAsc(doctorClinic).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public AvailabilityRuleResponse updateAvailabilityRule(
            String email,
            Long availabilityRuleId,
            UpdateAvailabilityRuleRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        AvailabilityRule availabilityRule = entityFinder.getAvailabilityRuleByIdAndDoctor(availabilityRuleId, doctor);
        DoctorClinic doctorClinic = availabilityRule.getDoctorClinic();
        ConsultationType consultationType = getConsultationTypeForDoctorClinic(request.consultationTypeId(), doctorClinic);

        Short dayOfWeek = toDatabaseDayOfWeek(request.dayOfWeek());
        validateNoOverlapExcludingCurrentRule(
                doctorClinic,
                dayOfWeek,
                request.startTime(),
                request.endTime(),
                availabilityRule.getId()
        );

        availabilityRule.setConsultationType(consultationType);
        availabilityRule.setDayOfWeek(dayOfWeek);
        availabilityRule.setStartTime(request.startTime());
        availabilityRule.setEndTime(request.endTime());

        AvailabilityRule savedAvailabilityRule = availabilityRuleRepository.save(availabilityRule);
        return toResponse(savedAvailabilityRule);
    }

    @Transactional
    public void deleteAvailabilityRule(String email, Long availabilityRuleId) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);
        AvailabilityRule availabilityRule = entityFinder.getAvailabilityRuleByIdAndDoctor(availabilityRuleId, doctor);

        availabilityRuleRepository.delete(availabilityRule);
    }

    private ConsultationType getConsultationTypeForDoctorClinic(Long consultationTypeId, DoctorClinic doctorClinic) {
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
            Short dayOfWeek,
            java.time.LocalTime startTime,
            java.time.LocalTime endTime
    ) {
        boolean overlaps = availabilityRuleRepository.existsOverlappingRule(
                doctorClinic,
                dayOfWeek,
                startTime,
                endTime
        );

        if (overlaps) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Availability rule overlaps with an existing rule");
        }
    }


    private void validateNoOverlapExcludingCurrentRule(
            DoctorClinic doctorClinic,
            Short dayOfWeek,
            java.time.LocalTime startTime,
            java.time.LocalTime endTime,
            Long excludedRuleId
    ) {
        boolean overlaps = availabilityRuleRepository.existsOverlappingRuleExcludingId(
                doctorClinic,
                dayOfWeek,
                startTime,
                endTime,
                excludedRuleId
        );

        if (overlaps) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Availability rule overlaps with an existing rule");
        }
    }

    private Short toDatabaseDayOfWeek(DayOfWeek dayOfWeek) {
        return (short) dayOfWeek.getValue();
    }

    private DayOfWeek toApiDayOfWeek(Short dayOfWeek) {
        return DayOfWeek.of(dayOfWeek);
    }

    private AvailabilityRuleResponse toResponse(AvailabilityRule availabilityRule) {
        return AvailabilityRuleResponse.builder()
                .id(availabilityRule.getId())
                .consultationTypeId(availabilityRule.getConsultationType().getId())
                .consultationTypeName(availabilityRule.getConsultationType().getName())
                .dayOfWeek(toApiDayOfWeek(availabilityRule.getDayOfWeek()))
                .startTime(availabilityRule.getStartTime())
                .endTime(availabilityRule.getEndTime())
                .build();
    }
}
