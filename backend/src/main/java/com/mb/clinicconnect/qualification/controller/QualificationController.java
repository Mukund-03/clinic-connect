package com.mb.clinicconnect.qualification.controller;

import com.mb.clinicconnect.qualification.dto.CreateQualificationRequest;
import com.mb.clinicconnect.qualification.dto.QualificationResponse;
import com.mb.clinicconnect.qualification.dto.UpdateQualificationRequest;
import com.mb.clinicconnect.qualification.service.QualificationService;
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
@RequestMapping("/api/v1/doctors/me/qualifications")
@RequiredArgsConstructor
public class QualificationController {

    private final QualificationService qualificationService;

    @GetMapping
    public ResponseEntity<List<QualificationResponse>> getCurrentDoctorQualifications(Authentication authentication) {
        return ResponseEntity.ok(qualificationService.getCurrentDoctorQualifications(authentication.getName()));
    }

    @PostMapping
    public ResponseEntity<QualificationResponse> createCurrentDoctorQualification(
            Authentication authentication,
            @Valid @RequestBody CreateQualificationRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(qualificationService.createCurrentDoctorQualification(authentication.getName(), request));
    }

    @PutMapping("/{qualificationId}")
    public ResponseEntity<QualificationResponse> updateCurrentDoctorQualification(
            Authentication authentication,
            @PathVariable Long qualificationId,
            @Valid @RequestBody UpdateQualificationRequest request
    ) {
        return ResponseEntity.ok(
                qualificationService.updateCurrentDoctorQualification(authentication.getName(), qualificationId, request)
        );
    }

    @DeleteMapping("/{qualificationId}")
    public ResponseEntity<Void> deleteCurrentDoctorQualification(
            Authentication authentication,
            @PathVariable Long qualificationId
    ) {
        qualificationService.deleteCurrentDoctorQualification(authentication.getName(), qualificationId);
        return ResponseEntity.noContent().build();
    }
}
