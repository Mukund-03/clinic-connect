package com.mb.clinicconnect.appointment.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateDoctorNotesRequest(
        @NotBlank(message = "Doctor notes are required")
        @Size(max = 5000, message = "Doctor notes must not exceed 5000 characters")
        String doctorNotes
) {
}
