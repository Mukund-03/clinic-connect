package com.mb.clinicconnect.qualification.dto;

import com.mb.clinicconnect.qualification.validation.YearOfCompletion;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateQualificationRequest(
        @NotBlank(message = "Degree name is required")
        @Size(max = 150, message = "Degree name must not exceed 150 characters")
        String degreeName,

        @NotBlank(message = "Institution is required")
        @Size(max = 150, message = "Institution must not exceed 150 characters")
        String institution,

        @NotNull(message = "Year of completion is required")
        @YearOfCompletion
        Short yearOfCompletion
) {
}
