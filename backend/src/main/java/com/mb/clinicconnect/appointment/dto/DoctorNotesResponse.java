package com.mb.clinicconnect.appointment.dto;

import lombok.Builder;

@Builder
public record DoctorNotesResponse(
        Long appointmentId,
        String doctorNotes
) {
}
