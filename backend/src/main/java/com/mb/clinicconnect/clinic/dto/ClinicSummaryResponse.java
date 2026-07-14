package com.mb.clinicconnect.clinic.dto;

import lombok.Builder;

@Builder
public record ClinicSummaryResponse(
        Long id,
        String name
) {
}
