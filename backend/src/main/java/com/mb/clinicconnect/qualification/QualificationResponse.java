package com.mb.clinicconnect.qualification;

import lombok.Builder;

@Builder
public record QualificationResponse(
        Long id,
        String degreeName,
        String institution,
        Short yearOfCompletion
) {
}
