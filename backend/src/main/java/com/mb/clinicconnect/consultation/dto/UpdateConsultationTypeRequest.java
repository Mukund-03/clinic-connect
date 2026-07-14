package com.mb.clinicconnect.consultation.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record UpdateConsultationTypeRequest(
        @NotBlank(message = "Consultation type name is required")
        @Size(max = 100, message = "Consultation type name must not exceed 100 characters")
        String name,

        @NotNull(message = "Fee is required")
        @DecimalMin(value = "0.00", message = "Fee must be greater than or equal to 0")
        @Digits(integer = 8, fraction = 2, message = "Fee must have up to 8 integer digits and 2 decimal places")
        BigDecimal fee,

        @NotNull(message = "Slot duration is required")
        @Positive(message = "Slot duration must be greater than 0")
        Short slotDurationMinutes,

        @Size(max = 2000, message = "Description must not exceed 2000 characters")
        String description
) {
}
