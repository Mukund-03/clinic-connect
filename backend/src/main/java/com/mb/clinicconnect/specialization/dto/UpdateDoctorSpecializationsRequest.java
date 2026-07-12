package com.mb.clinicconnect.specialization.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public record UpdateDoctorSpecializationsRequest(
        @NotNull(message = "Specialization IDs are required")
        @NotEmpty(message = "At least one specialization ID is required")
        List<Long> specializationIds
) {
}
