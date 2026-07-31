package com.mb.clinicconnect.clinic.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record CreateClinicRequest(
        @NotBlank(message = "Clinic name is required")
        @Size(max = 150, message = "Clinic name must not exceed 150 characters")
        String name,

        @NotBlank(message = "Address line 1 is required")
        @Size(max = 255, message = "Address line 1 must not exceed 255 characters")
        String addressLine1,

        @Size(max = 255, message = "Address line 2 must not exceed 255 characters")
        String addressLine2,

        @NotBlank(message = "City is required")
        @Size(max = 100, message = "City must not exceed 100 characters")
        String city,

        @NotBlank(message = "State is required")
        @Size(max = 100, message = "State must not exceed 100 characters")
        String state,

        @NotBlank(message = "Pincode is required")
        @Pattern(regexp = "^[1-9][0-9]{5}$", message = "Pincode must be a valid Indian pincode")
        String pincode,

        @DecimalMin(value = "-90.000000", message = "Latitude must be greater than or equal to -90")
        @DecimalMax(value = "90.000000", message = "Latitude must be less than or equal to 90")
        @Digits(integer = 2, fraction = 6, message = "Latitude must have up to 2 integer digits and 6 decimal places")
        BigDecimal latitude,

        @DecimalMin(value = "-180.000000", message = "Longitude must be greater than or equal to -180")
        @DecimalMax(value = "180.000000", message = "Longitude must be less than or equal to 180")
        @Digits(integer = 3, fraction = 6, message = "Longitude must have up to 3 integer digits and 6 decimal places")
        BigDecimal longitude,

        @NotBlank(message = "Phone Number is required")
        @Size(max = 20, message = "Phone number must not exceed 20 characters")
        @Pattern(
                regexp = "^(?:\\+91[-\\s]?)?[6-9]\\d{9}$",
                message = "Phone number must be a valid Indian mobile number"
        )
        String phone,

        @Size(max = 2000, message = "Description must not exceed 2000 characters")
        String description
) {
}
