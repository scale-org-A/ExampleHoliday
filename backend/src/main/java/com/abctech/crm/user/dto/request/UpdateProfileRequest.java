package com.abctech.crm.user.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

import com.abctech.crm.validation.ValidPhoneNumber;

/**
 * Update profile request DTO (for /profile endpoint - user updates own info).
 */
@Data
public class UpdateProfileRequest {

    @NotBlank(message = "First name is required")
    @Size(max = 100)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(max = 100)
    private String lastName;

    @Size(max = 20)
    @ValidPhoneNumber
    private String phone;

    private String avatar;
}
