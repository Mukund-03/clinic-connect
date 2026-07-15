package com.mb.clinicconnect.availability.dto;

import com.mb.clinicconnect.entity.AvailabilityType;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public record CreateAvailabilityExceptionRequest(
        Long consultationTypeId,

        @NotNull(message = "Start date time is required")
        LocalDateTime startDateTime,

        @NotNull(message = "End date time is required")
        LocalDateTime endDateTime,

        @NotNull(message = "Availability exception type is required")
        AvailabilityType type,

        @Size(max = 2000, message = "Reason must not exceed 2000 characters")
        String reason
) {
}
