package com.mb.clinicconnect.specialization.dto;

import lombok.Builder;

@Builder
public record SpecializationResponse(
        Long id,
        String name
) {
}
