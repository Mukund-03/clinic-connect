package com.mb.clinicconnect.doctor.dto;

import java.math.BigDecimal;
import java.util.List;
import lombok.Builder;

@Builder
public record DoctorSearchResponse(
        Long doctorId,
        String name,
        List<String> specializations,
        List<String> clinics,
        BigDecimal startingConsultationFee
) {
}
