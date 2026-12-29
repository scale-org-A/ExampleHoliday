package com.abctech.crm.auth.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * Login request - accepts username OR email + password.
 */
@Data
public class LoginRequest {

    @NotBlank(message = "Email or username is required")
    private String login;   // can be email or username

    @NotBlank(message = "Password is required")
    private String password;
}
