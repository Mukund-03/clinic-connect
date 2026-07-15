package com.mb.clinicconnect.availability.dto;

import com.mb.clinicconnect.entity.AvailabilityType;
import java.time.LocalDateTime;
import lombok.Builder;

@Builder
public record AvailabilityExceptionResponse(
        Long id,
        Long consultationTypeId,
        String consultationTypeName,
        LocalDateTime startDateTime,
        LocalDateTime endDateTime,
        AvailabilityType type,
        String reason
) {
}
