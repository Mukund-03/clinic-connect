package com.mb.clinicconnect.availability.controller;

import com.mb.clinicconnect.availability.dto.AvailabilityRuleResponse;
import com.mb.clinicconnect.availability.dto.CreateAvailabilityRuleRequest;
import com.mb.clinicconnect.availability.dto.UpdateAvailabilityRuleRequest;
import com.mb.clinicconnect.availability.service.AvailabilityRuleService;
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
public class AvailabilityRuleController {

    private final AvailabilityRuleService availabilityRuleService;

    @PostMapping("/clinics/{clinicId}/availability-rules")
    public ResponseEntity<AvailabilityRuleResponse> createAvailabilityRule(
            Authentication authentication,
            @PathVariable Long clinicId,
            @Valid @RequestBody CreateAvailabilityRuleRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(availabilityRuleService.createAvailabilityRule(authentication.getName(), clinicId, request));
    }

    @GetMapping("/clinics/{clinicId}/availability-rules")
    public ResponseEntity<List<AvailabilityRuleResponse>> getAvailabilityRules(
            Authentication authentication,
            @PathVariable Long clinicId
    ) {
        return ResponseEntity.ok(availabilityRuleService.getAvailabilityRules(authentication.getName(), clinicId));
    }

    @PutMapping("/availability-rules/{availabilityRuleId}")
    public ResponseEntity<AvailabilityRuleResponse> updateAvailabilityRule(
            Authentication authentication,
            @PathVariable Long availabilityRuleId,
            @Valid @RequestBody UpdateAvailabilityRuleRequest request
    ) {
        return ResponseEntity.ok(
                availabilityRuleService.updateAvailabilityRule(authentication.getName(), availabilityRuleId, request)
        );
    }

    @DeleteMapping("/availability-rules/{availabilityRuleId}")
    public ResponseEntity<Void> deleteAvailabilityRule(
            Authentication authentication,
            @PathVariable Long availabilityRuleId
    ) {
        availabilityRuleService.deleteAvailabilityRule(authentication.getName(), availabilityRuleId);
        return ResponseEntity.noContent().build();
    }
}
