package com.mb.clinicconnect.doctor.dto;

import java.math.BigDecimal;
import java.util.List;
import lombok.Builder;

@Builder
public record DoctorPublicProfileResponse(
        Long doctorId,
        String name,
        List<String> qualifications,
        List<String> specializations,
        List<ClinicInfo> clinics
) {

    @Builder
    public record ClinicInfo(
            Long clinicId,
            String clinicName,
            String address,
            List<ConsultationTypeInfo> consultationTypes
    ) {
    }

    @Builder
    public record ConsultationTypeInfo(
            Long id,
            String name,
            BigDecimal consultationFee,
            Short slotDurationMinutes
    ) {
    }
}
