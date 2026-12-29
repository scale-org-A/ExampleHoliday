package com.abctech.crm.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

/**
 * Custom validation annotation for email domain constraint (@abctech.com or @ptit.edu.vn).
 */
@Documented
@Constraint(validatedBy = EmailDomainValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidEmailDomain {

    String message() default "Email must end with @abctech.com or @ptit.edu.vn";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
