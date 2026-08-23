package com.mb.clinicconnect.appointment.dto;

import com.mb.clinicconnect.entity.AppointmentStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Builder;

@Builder
public record AppointmentResponse(
        Long id,
        String doctorName,
        String clinicName,
        String clinicAddress,
        String consultationType,
        BigDecimal consultationFee,
        LocalDateTime appointmentStart,
        LocalDateTime appointmentEnd,
        AppointmentStatus status,
        String reasonForVisit,
        String doctorNotes,
        LocalDateTime createdAt
) {
}

