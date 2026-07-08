package com.mb.clinicconnect.patient.dto;

import com.mb.clinicconnect.entity.Gender;
import java.time.LocalDate;
import lombok.Builder;

@Builder
public record PatientProfileResponse(
        String email,
        String firstName,
        String lastName,
        String phone,
        String profilePictureUrl,
        LocalDate dateOfBirth,
        Gender gender
) {
}
