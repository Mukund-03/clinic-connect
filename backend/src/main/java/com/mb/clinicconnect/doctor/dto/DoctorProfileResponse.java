package com.mb.clinicconnect.doctor.dto;

import lombok.Builder;

@Builder
public record DoctorProfileResponse(
        String email,
        String firstName,
        String lastName,
        String phone,
        String profilePictureUrl,
        String registrationNumber,
        Short experienceYears,
        String bio
) {
}
