package com.mb.clinicconnect.availability.dto;

import java.time.DayOfWeek;
import java.time.LocalTime;
import lombok.Builder;

@Builder
public record AvailabilityRuleResponse(
        Long id,
        Long consultationTypeId,
        String consultationTypeName,
        DayOfWeek dayOfWeek,
        LocalTime startTime,
        LocalTime endTime
) {
}
