package com.abctech.crm.role.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.Set;

/**
 * Create role request DTO.
 */
@Data
public class CreateRoleRequest {

    @NotBlank(message = "Role name is required")
    @Size(max = 100)
    @Pattern(regexp = "^[A-Z_]+$", message = "Role name must be uppercase letters and underscores only")
    private String name;

    @Size(max = 500)
    private String description;

    private Boolean isActive = true;

    private Set<Long> permissionIds;
}
