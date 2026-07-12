package com.mb.clinicconnect.specialization.controller;

import com.mb.clinicconnect.specialization.dto.SpecializationResponse;
import com.mb.clinicconnect.specialization.dto.UpdateDoctorSpecializationsRequest;
import com.mb.clinicconnect.specialization.service.SpecializationService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class SpecializationController {

    private final SpecializationService specializationService;

    @GetMapping("/api/v1/specializations")
    public ResponseEntity<List<SpecializationResponse>> getAllSpecializations() {
        return ResponseEntity.ok(specializationService.getAllSpecializations());
    }

    @GetMapping("/api/v1/doctors/me/specializations")
    public ResponseEntity<List<SpecializationResponse>> getCurrentDoctorSpecializations(
            Authentication authentication
    ) {
        return ResponseEntity.ok(specializationService.getCurrentDoctorSpecializations(authentication.getName()));
    }

    @PutMapping("/api/v1/doctors/me/specializations")
    public ResponseEntity<List<SpecializationResponse>> updateDoctorSpecializations(
            Authentication authentication,
            @Valid @RequestBody UpdateDoctorSpecializationsRequest request
    ) {
        return ResponseEntity.ok(
                specializationService.updateDoctorSpecializations(authentication.getName(), request)
        );
    }
}
