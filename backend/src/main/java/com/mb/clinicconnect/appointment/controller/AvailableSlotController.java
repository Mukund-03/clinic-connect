package com.mb.clinicconnect.appointment.controller;

import com.mb.clinicconnect.appointment.dto.AvailableSlotResponse;
import com.mb.clinicconnect.appointment.service.AvailableSlotService;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AvailableSlotController {

    private final AvailableSlotService availableSlotService;

    @GetMapping("/api/v1/consultation-types/{consultationTypeId}/available-slots")
    public ResponseEntity<List<AvailableSlotResponse>> getAvailableSlots(
            @PathVariable Long consultationTypeId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return ResponseEntity.ok(availableSlotService.getAvailableSlots(consultationTypeId, date));
    }
}
