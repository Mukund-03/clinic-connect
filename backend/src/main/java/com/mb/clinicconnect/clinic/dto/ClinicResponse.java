package com.mb.clinicconnect.clinic.dto;

import java.math.BigDecimal;
import lombok.Builder;

@Builder
public record ClinicResponse(
        Long id,
        String name,
        String addressLine1,
        String addressLine2,
        String city,
        String state,
        String pincode,
        BigDecimal latitude,
        BigDecimal longitude,
        String phone,
        String description
) {
}
