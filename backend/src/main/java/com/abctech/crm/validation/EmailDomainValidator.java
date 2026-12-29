package com.abctech.crm.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

/**
 * Validates that an email ends with @abctech.com or @ptit.edu.vn.
 */
public class EmailDomainValidator implements ConstraintValidator<ValidEmailDomain, String> {

    @Override
    public boolean isValid(String email, ConstraintValidatorContext context) {
        if (email == null || email.isBlank()) {
            return true; // Use @NotBlank or @NotNull for presence validation
        }
        String lowerCaseEmail = email.toLowerCase().trim();
        return lowerCaseEmail.endsWith("@abctech.com") || lowerCaseEmail.endsWith("@ptit.edu.vn");
    }
}
