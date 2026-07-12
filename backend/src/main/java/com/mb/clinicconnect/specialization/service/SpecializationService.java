package com.mb.clinicconnect.specialization.service;

import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.doctor.entity.Doctor;
import com.mb.clinicconnect.specialization.dto.SpecializationResponse;
import com.mb.clinicconnect.specialization.dto.UpdateDoctorSpecializationsRequest;
import com.mb.clinicconnect.specialization.entity.Specialization;
import com.mb.clinicconnect.specialization.repository.SpecializationRepository;
import com.mb.clinicconnect.user.entity.User;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class SpecializationService {

    private final EntityFinder entityFinder;
    private final SpecializationRepository specializationRepository;

    public List<SpecializationResponse> getAllSpecializations() {
        return specializationRepository.findAllByOrderByNameAsc().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<SpecializationResponse> getCurrentDoctorSpecializations(String email) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        return doctor.getSpecializations().stream()
                .sorted((left, right) -> left.getName().compareToIgnoreCase(right.getName()))
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public List<SpecializationResponse> updateDoctorSpecializations(
            String email,
            UpdateDoctorSpecializationsRequest request
    ) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        Set<Long> requestedIds = new LinkedHashSet<>(request.specializationIds());
        List<Specialization> specializations = specializationRepository.findAllByIdIn(requestedIds);

        if (specializations.size() != requestedIds.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "One or more specializations were not found");
        }

        doctor.getSpecializations().clear();
        doctor.getSpecializations().addAll(specializations);

        return doctor.getSpecializations().stream()
                .sorted((left, right) -> left.getName().compareToIgnoreCase(right.getName()))
                .map(this::toResponse)
                .toList();
    }

    private SpecializationResponse toResponse(Specialization specialization) {
        return SpecializationResponse.builder()
                .id(specialization.getId())
                .name(specialization.getName())
                .build();
    }
}
