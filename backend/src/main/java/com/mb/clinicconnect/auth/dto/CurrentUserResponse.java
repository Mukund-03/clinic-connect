package com.mb.clinicconnect.auth.dto;

import com.mb.clinicconnect.entity.UserRole;
import lombok.Builder;

@Builder
public record CurrentUserResponse(
        Long id,
        String firstName,
        String lastName,
        String email,
        UserRole role,
        String profilePictureUrl
) {
}
