package com.mb.clinicconnect.doctor.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateDoctorProfileRequest(
        @NotBlank(message = "First name is required")
        @Size(max = 100, message = "First name must not exceed 100 characters")
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 100, message = "Last name must not exceed 100 characters")
        String lastName,

        @NotBlank(message = "Phone number is required")
        @jakarta.validation.constraints.Pattern(
                regexp = "^(?:\\+91[-\\s]?)?[6-9]\\d{9}$",
                message = "Phone number must be a valid Indian mobile number"
        )
        String phone,

        @Min(value = 0, message = "Experience years must be non-negative")
        Short experienceYears,

        @Size(max = 2000, message = "Bio must not exceed 2000 characters")
        String bio
) {
}
