package com.abctech.crm.role.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.Set;

/**
 * Update role request DTO.
 */
@Data
public class UpdateRoleRequest {

    @NotBlank(message = "Role name is required")
    @Size(max = 100)
    @Pattern(regexp = "^[A-Z_]+$", message = "Role name must be uppercase letters and underscores only")
    private String name;

    @Size(max = 500)
    private String description;

    private Boolean isActive;

    private Set<Long> permissionIds;
}
