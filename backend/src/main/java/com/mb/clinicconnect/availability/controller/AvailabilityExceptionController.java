package com.mb.clinicconnect.availability.controller;

import com.mb.clinicconnect.availability.dto.AvailabilityExceptionResponse;
import com.mb.clinicconnect.availability.dto.CreateAvailabilityExceptionRequest;
import com.mb.clinicconnect.availability.dto.UpdateAvailabilityExceptionRequest;
import com.mb.clinicconnect.availability.service.AvailabilityExceptionService;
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
public class AvailabilityExceptionController {

    private final AvailabilityExceptionService availabilityExceptionService;

    @PostMapping("/clinics/{clinicId}/availability-exceptions")
    public ResponseEntity<AvailabilityExceptionResponse> createAvailabilityException(
            Authentication authentication,
            @PathVariable Long clinicId,
            @Valid @RequestBody CreateAvailabilityExceptionRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(availabilityExceptionService.createAvailabilityException(
                        authentication.getName(),
                        clinicId,
                        request
                ));
    }

    @GetMapping("/clinics/{clinicId}/availability-exceptions")
    public ResponseEntity<List<AvailabilityExceptionResponse>> getAvailabilityExceptions(
            Authentication authentication,
            @PathVariable Long clinicId
    ) {
        return ResponseEntity.ok(
                availabilityExceptionService.getAvailabilityExceptions(authentication.getName(), clinicId)
        );
    }

    @PutMapping("/availability-exceptions/{exceptionId}")
    public ResponseEntity<AvailabilityExceptionResponse> updateAvailabilityException(
            Authentication authentication,
            @PathVariable Long exceptionId,
            @Valid @RequestBody UpdateAvailabilityExceptionRequest request
    ) {
        return ResponseEntity.ok(
                availabilityExceptionService.updateAvailabilityException(authentication.getName(), exceptionId, request)
        );
    }

    @DeleteMapping("/availability-exceptions/{exceptionId}")
    public ResponseEntity<Void> deleteAvailabilityException(
            Authentication authentication,
            @PathVariable Long exceptionId
    ) {
        availabilityExceptionService.deleteAvailabilityException(authentication.getName(), exceptionId);
        return ResponseEntity.noContent().build();
    }
}
