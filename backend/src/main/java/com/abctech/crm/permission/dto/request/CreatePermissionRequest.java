package com.abctech.crm.permission.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

/**
 * Create permission request DTO.
 */
@Data
public class CreatePermissionRequest {

    @NotBlank(message = "Permission name is required")
    @Size(max = 100)
    @Pattern(regexp = "^[A-Z_]+$", message = "Permission name must be uppercase letters and underscores only")
    private String name;

    @Size(max = 500)
    private String description;

    @Size(max = 100)
    private String resource;

    @Size(max = 50)
    private String action;
}
