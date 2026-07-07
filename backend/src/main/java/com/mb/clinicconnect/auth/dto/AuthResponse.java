package com.mb.clinicconnect.auth.dto;

import java.time.Instant;
import lombok.Builder;

@Builder
public record AuthResponse(
        String accessToken,
        String refreshToken,
        String tokenType,
        Instant expiresAt
) {
}
