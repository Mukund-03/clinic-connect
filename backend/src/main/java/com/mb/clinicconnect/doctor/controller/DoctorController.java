package com.mb.clinicconnect.doctor.controller;

import com.mb.clinicconnect.doctor.dto.DoctorProfileResponse;
import com.mb.clinicconnect.doctor.dto.UpdateDoctorProfileRequest;
import com.mb.clinicconnect.doctor.service.DoctorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/doctors")
@RequiredArgsConstructor
public class DoctorController {

    private final DoctorService doctorService;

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
}
