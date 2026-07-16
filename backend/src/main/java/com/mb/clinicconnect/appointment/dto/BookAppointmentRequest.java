package com.mb.clinicconnect.appointment.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public record BookAppointmentRequest(
        @NotNull(message = "Consultation type ID is required")
        Long consultationTypeId,

        @NotNull(message = "Appointment start time is required")
        LocalDateTime appointmentStart,

        String reasonForVisit
) {
}
