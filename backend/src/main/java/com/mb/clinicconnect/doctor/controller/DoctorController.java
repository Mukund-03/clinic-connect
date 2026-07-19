package com.mb.clinicconnect.doctor.controller;

import com.mb.clinicconnect.appointment.dto.AppointmentDashboardResponse;
import com.mb.clinicconnect.doctor.dto.DoctorProfileResponse;
import com.mb.clinicconnect.doctor.dto.UpdateDoctorProfileRequest;
import com.mb.clinicconnect.doctor.service.DoctorService;
import com.mb.clinicconnect.appointment.service.AppointmentService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/doctors")
@RequiredArgsConstructor
public class DoctorController {

    private final DoctorService doctorService;
    private final AppointmentService appointmentService;

    @GetMapping("/me")
    public ResponseEntity<DoctorProfileResponse> getCurrentDoctorProfile(Authentication authentication) {
        return ResponseEntity.ok(doctorService.getCurrentDoctorProfile(authentication.getName()));
    }

    @PutMapping("/me")
    public ResponseEntity<DoctorProfileResponse> updateCurrentDoctorProfile(
            Authentication authentication,
            @Valid @RequestBody UpdateDoctorProfileRequest request
    ) {
        return ResponseEntity.ok(doctorService.updateCurrentDoctorProfile(authentication.getName(), request));
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDashboardResponse>> getAppointments(
            Authentication authentication,
            @RequestParam("date") LocalDate date
    ) {
        List<AppointmentDashboardResponse> response = appointmentService.getDoctorAppointments(
                authentication.getName(),
                date
        );
        return ResponseEntity.ok(response);
    }
}
