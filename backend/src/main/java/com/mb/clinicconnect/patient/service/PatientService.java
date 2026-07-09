package com.mb.clinicconnect.patient.service;

import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.patient.dto.PatientProfileResponse;
import com.mb.clinicconnect.patient.dto.UpdatePatientProfileRequest;
import com.mb.clinicconnect.patient.entity.Patient;
import com.mb.clinicconnect.patient.repository.PatientRepository;
import com.mb.clinicconnect.user.entity.User;
import com.mb.clinicconnect.user.repository.UserRepository;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final EntityFinder entityFinder;
    private final UserRepository userRepository;
    private final PatientRepository patientRepository;

    public PatientProfileResponse getCurrentPatientProfile(String email) {
        User user = entityFinder.getUserByEmail(email);
        Patient patient = entityFinder.getPatientByUser(user);

        return PatientProfileResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .profilePictureUrl(user.getProfilePictureUrl())
                .dateOfBirth(patient.getDateOfBirth())
                .gender(patient.getGender())
                .build();
    }

    @Transactional
    public PatientProfileResponse updateCurrentPatientProfile(String email, UpdatePatientProfileRequest request) {
        User user = entityFinder.getUserByEmail(email);
        Patient patient = entityFinder.getPatientByUser(user);

        userRepository.findByPhone(request.phone())
                .filter(existingUser -> !existingUser.getId().equals(user.getId()))
                .ifPresent(existingUser -> {
                    throw new ResponseStatusException(HttpStatus.CONFLICT, "Phone number is already in use");
                });

        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        user.setPhone(request.phone());
        user.setUpdatedAt(LocalDateTime.now());

        patient.setDateOfBirth(request.dateOfBirth());
        patient.setGender(request.gender());

        userRepository.save(user);
        patientRepository.save(patient);

        return PatientProfileResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .profilePictureUrl(user.getProfilePictureUrl())
                .dateOfBirth(patient.getDateOfBirth())
                .gender(patient.getGender())
                .build();
    }
}
