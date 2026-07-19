package com.mb.clinicconnect.appointment.dto;

import com.mb.clinicconnect.entity.AppointmentStatus;
import java.time.LocalDateTime;
import lombok.Builder;

@Builder
public record AppointmentDashboardResponse(
        Long appointmentId,
        LocalDateTime appointmentStart,
        LocalDateTime appointmentEnd,
        String patientName,
        String consultationType,
        AppointmentStatus status
) {
}
