package com.mb.clinicconnect.qualification.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.time.Year;

public class YearOfCompletionValidator implements ConstraintValidator<YearOfCompletion, Short> {

    @Override
    public boolean isValid(Short value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }

        int currentYear = Year.now().getValue();
        return value >= 1900 && value <= currentYear;
    }
}
