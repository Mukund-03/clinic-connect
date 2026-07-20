package com.mb.clinicconnect.appointment.controller;

import com.mb.clinicconnect.appointment.dto.AppointmentResponse;
import com.mb.clinicconnect.appointment.dto.AppointmentSummaryResponse;
import com.mb.clinicconnect.appointment.dto.BookAppointmentRequest;
import com.mb.clinicconnect.appointment.dto.DoctorNotesResponse;
import com.mb.clinicconnect.appointment.dto.UpdateDoctorNotesRequest;
import com.mb.clinicconnect.appointment.service.AppointmentService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<AppointmentResponse> bookAppointment(
            Authentication authentication,
            @Valid @RequestBody BookAppointmentRequest request
    ) {
        AppointmentResponse response = appointmentService.bookAppointment(
                authentication.getName(),
                request
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<List<AppointmentSummaryResponse>> getMyAppointments(
            Authentication authentication
    ) {
        List<AppointmentSummaryResponse> response = appointmentService.getPatientAppointments(
                authentication.getName()
        );
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{appointmentId}")
    public ResponseEntity<Object> getAppointmentDetails(
            Authentication authentication,
            @PathVariable Long appointmentId
    ) {
        Object response = appointmentService.getAppointmentDetailsForActor(
                authentication.getName(),
                appointmentId
        );
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{appointmentId}/cancel")
    public ResponseEntity<AppointmentResponse> cancelAppointment(
            Authentication authentication,
            @PathVariable Long appointmentId
    ) {
        AppointmentResponse response = appointmentService.cancelAppointment(
                authentication.getName(),
                appointmentId
        );
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{appointmentId}/complete")
    public ResponseEntity<AppointmentResponse> completeAppointment(
            Authentication authentication,
            @PathVariable Long appointmentId
    ) {
        AppointmentResponse response = appointmentService.completeAppointment(
                authentication.getName(),
                appointmentId
        );
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{appointmentId}/no-show")
    public ResponseEntity<AppointmentResponse> markNoShow(
            Authentication authentication,
            @PathVariable Long appointmentId
    ) {
        AppointmentResponse response = appointmentService.markNoShow(
                authentication.getName(),
                appointmentId
        );
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{appointmentId}/notes")
    public ResponseEntity<DoctorNotesResponse> updateDoctorNotes(
            Authentication authentication,
            @PathVariable Long appointmentId,
            @Valid @RequestBody UpdateDoctorNotesRequest request
    ) {
        DoctorNotesResponse response = appointmentService.updateDoctorNotes(
                authentication.getName(),
                appointmentId,
                request
        );
        return ResponseEntity.ok(response);
    }
}
