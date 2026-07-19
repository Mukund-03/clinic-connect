package com.mb.clinicconnect.appointment.dto;

import com.mb.clinicconnect.entity.AppointmentStatus;
import com.mb.clinicconnect.entity.Gender;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Builder;

@Builder
public record AppointmentDetailForDoctorResponse(
        Long appointmentId,
        PatientInfo patient,
        String consultationType,
        LocalDateTime appointmentStart,
        LocalDateTime appointmentEnd,
        AppointmentStatus status,
        String reasonForVisit,
        String doctorNotes
) {
    public record PatientInfo(
            String name,
            Gender gender,
            LocalDate dateOfBirth,
            String phoneNumber
    ) {}
}
