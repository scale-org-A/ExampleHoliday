package com.abctech.crm.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import org.springframework.util.StringUtils;

/**
 * Validator implementation for @ValidPhoneNumber annotation.
 */
public class PhoneNumberValidator implements ConstraintValidator<ValidPhoneNumber, String> {

    // Supports Vietnamese phone numbers and international format
    private static final String PHONE_REGEX = "^(\\+?84|0)[35789]\\d{8}$|^\\+?[1-9]\\d{6,14}$";

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (!StringUtils.hasText(value)) {
            return true; // Not required - use @NotBlank separately
        }
        return value.matches(PHONE_REGEX);
    }
}
