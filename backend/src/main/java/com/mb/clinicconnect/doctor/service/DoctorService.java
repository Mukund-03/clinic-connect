package com.mb.clinicconnect.doctor.service;

import com.mb.clinicconnect.common.service.EntityFinder;
import com.mb.clinicconnect.doctor.dto.DoctorProfileResponse;
import com.mb.clinicconnect.doctor.dto.UpdateDoctorProfileRequest;
import com.mb.clinicconnect.doctor.entity.Doctor;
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
public class DoctorService {

    private final EntityFinder entityFinder;
    private final UserRepository userRepository;

    public DoctorProfileResponse getCurrentDoctorProfile(String email) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        return DoctorProfileResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .profilePictureUrl(user.getProfilePictureUrl())
                .registrationNumber(doctor.getRegistrationNumber())
                .experienceYears(doctor.getExperienceYears())
                .bio(doctor.getBio())
                .build();
    }

    @Transactional
    public DoctorProfileResponse updateCurrentDoctorProfile(String email, UpdateDoctorProfileRequest request) {
        User user = entityFinder.getUserByEmail(email);
        Doctor doctor = entityFinder.getDoctorByUser(user);

        userRepository.findByPhone(request.phone())
                .filter(existingUser -> !existingUser.getId().equals(user.getId()))
                .ifPresent(existingUser -> {
                    throw new ResponseStatusException(HttpStatus.CONFLICT, "Phone number is already in use");
                });

        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        user.setPhone(request.phone());
        user.setUpdatedAt(LocalDateTime.now());

        doctor.setExperienceYears(request.experienceYears());
        doctor.setBio(request.bio());

        userRepository.save(user);

        return DoctorProfileResponse.builder()
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .profilePictureUrl(user.getProfilePictureUrl())
                .registrationNumber(doctor.getRegistrationNumber())
                .experienceYears(doctor.getExperienceYears())
                .bio(doctor.getBio())
                .build();
    }
}
