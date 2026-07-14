package com.mb.clinicconnect.consultation.controller;

import com.mb.clinicconnect.consultation.dto.ConsultationTypeResponse;
import com.mb.clinicconnect.consultation.dto.CreateConsultationTypeRequest;
import com.mb.clinicconnect.consultation.dto.UpdateConsultationTypeRequest;
import com.mb.clinicconnect.consultation.service.ConsultationTypeService;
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
@RequiredArgsConstructor
@RequestMapping("/api/v1")
public class ConsultationTypeController {

    private final ConsultationTypeService consultationTypeService;

    @PostMapping("/clinics/{clinicId}/consultation-types")
    public ResponseEntity<ConsultationTypeResponse> createConsultationType(
            Authentication authentication,
            @PathVariable Long clinicId,
            @Valid @RequestBody CreateConsultationTypeRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(consultationTypeService.createConsultationType(authentication.getName(), clinicId, request));
    }

    @GetMapping("/clinics/{clinicId}/consultation-types")
    public ResponseEntity<List<ConsultationTypeResponse>> getConsultationTypes(
            Authentication authentication,
            @PathVariable Long clinicId
    ) {
        return ResponseEntity.ok(consultationTypeService.getConsultationTypes(authentication.getName(), clinicId));
    }

    @PutMapping("/consultation-types/{consultationTypeId}")
    public ResponseEntity<ConsultationTypeResponse> updateConsultationType(
            Authentication authentication,
            @PathVariable Long consultationTypeId,
            @Valid @RequestBody UpdateConsultationTypeRequest request
    ) {
        return ResponseEntity.ok(
                consultationTypeService.updateConsultationType(authentication.getName(), consultationTypeId, request)
        );
    }

    @DeleteMapping("/consultation-types/{consultationTypeId}")
    public ResponseEntity<Void> deleteConsultationType(
            Authentication authentication,
            @PathVariable Long consultationTypeId
    ) {
        consultationTypeService.deleteConsultationType(authentication.getName(), consultationTypeId);
        return ResponseEntity.noContent().build();
    }
}
