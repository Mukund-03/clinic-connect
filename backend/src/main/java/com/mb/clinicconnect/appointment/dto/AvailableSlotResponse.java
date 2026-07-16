package com.mb.clinicconnect.appointment.dto;

import java.time.LocalTime;
import lombok.Builder;

@Builder
public record AvailableSlotResponse(
        LocalTime startTime,
        LocalTime endTime
) {
}
