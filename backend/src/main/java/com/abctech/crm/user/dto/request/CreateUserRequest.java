package com.abctech.crm.user.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import com.abctech.crm.validation.ValidPhoneNumber;
import java.util.Set;

/**
 * Create user request DTO.
 */
@Data
public class CreateUserRequest {

    @NotBlank(message = "First name is required")
    @Size(max = 100)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(max = 100)
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Size(max = 255)
    @com.abctech.crm.validation.ValidEmailDomain
    private String email;

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50)
    @Pattern(regexp = "^[a-zA-Z0-9_]+$", message = "Username can only contain letters, numbers and underscores")
    private String username;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    @Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).*$",
        message = "Password must contain uppercase, lowercase and number"
    )
    private String password;

    @Size(max = 20)
    @ValidPhoneNumber
    private String phone;

    private String avatar;

    private Boolean isActive = true;

    private Set<Long> roleIds;

    private Long departmentId;
}
