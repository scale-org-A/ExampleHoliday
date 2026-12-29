package com.abctech.crm.user.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import com.abctech.crm.validation.ValidPhoneNumber;
import java.util.Set;

/**
 * Update user request DTO.
 */
@Data
public class UpdateUserRequest {

    @NotBlank(message = "First name is required")
    @Size(max = 100)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(max = 100)
    private String lastName;

    @Email(message = "Invalid email format")
    @Size(max = 255)
    @com.abctech.crm.validation.ValidEmailDomain
    private String email;

    @Size(max = 20)
    @ValidPhoneNumber
    private String phone;

    private String avatar;

    private Boolean isActive;

    private Set<Long> roleIds;

    private Long departmentId;
}
