package com.mb.clinicconnect.consultation.dto;

import java.math.BigDecimal;
import lombok.Builder;

@Builder
public record ConsultationTypeResponse(
        Long id,
        String name,
        BigDecimal fee,
        Short slotDurationMinutes,
        String description
) {
}
