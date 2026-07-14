package com.mb.clinicconnect.clinic.controller;

import com.mb.clinicconnect.clinic.dto.ClinicResponse;
import com.mb.clinicconnect.clinic.dto.ClinicSummaryResponse;
import com.mb.clinicconnect.clinic.dto.CreateClinicRequest;
import com.mb.clinicconnect.clinic.dto.UpdateClinicRequest;
import com.mb.clinicconnect.clinic.service.ClinicService;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/clinics")
@RequiredArgsConstructor
public class ClinicController {

    private final ClinicService clinicService;

    @PostMapping
    public ResponseEntity<ClinicResponse> createClinic(
            Authentication authentication,
            @Valid @RequestBody CreateClinicRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(clinicService.createClinic(authentication.getName(), request));
    }

    @GetMapping("/me")
    public ResponseEntity<List<ClinicSummaryResponse>> getCurrentDoctorClinics(Authentication authentication) {
        return ResponseEntity.ok(clinicService.getCurrentDoctorClinics(authentication.getName()));
    }

    @GetMapping("/{clinicId}")
    public ResponseEntity<ClinicResponse> getClinic(
            Authentication authentication,
            @PathVariable Long clinicId
    ) {
        return ResponseEntity.ok(clinicService.getCurrentDoctorClinic(authentication.getName(), clinicId));
    }

    @PutMapping("/{clinicId}")
    public ResponseEntity<ClinicResponse> updateClinic(
            Authentication authentication,
            @PathVariable Long clinicId,
            @Valid @RequestBody UpdateClinicRequest request
    ) {
        return ResponseEntity.ok(clinicService.updateClinic(authentication.getName(), clinicId, request));
    }

    @DeleteMapping("/{clinicId}")
    public ResponseEntity<Void> deleteClinic(
            Authentication authentication,
            @PathVariable Long clinicId
    ) {
        clinicService.deleteClinic(authentication.getName(), clinicId);
        return ResponseEntity.noContent().build();
    }
}
