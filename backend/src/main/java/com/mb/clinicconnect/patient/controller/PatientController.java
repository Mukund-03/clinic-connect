package com.mb.clinicconnect.patient.controller;

import com.mb.clinicconnect.patient.dto.PatientProfileResponse;
import com.mb.clinicconnect.patient.dto.UpdatePatientProfileRequest;
import com.mb.clinicconnect.patient.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;

    @GetMapping("/me")
    public ResponseEntity<PatientProfileResponse> getCurrentPatientProfile(Authentication authentication) {
        return ResponseEntity.ok(patientService.getCurrentPatientProfile(authentication.getName()));
    }

    @PutMapping("/me")
    public ResponseEntity<PatientProfileResponse> updateCurrentPatientProfile(
            Authentication authentication,
            @Valid@RequestBody UpdatePatientProfileRequest request
    ) {
        return ResponseEntity.ok(patientService.updateCurrentPatientProfile(authentication.getName(), request));
    }
}
