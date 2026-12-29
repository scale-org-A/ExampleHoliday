package com.abctech.crm.department.dto.request;

import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * Request to update a Department.
 */
@Data
public class UpdateDepartmentRequest {

    @Size(max = 100, message = "Name must not exceed 100 characters")
    private String name;

    @Size(max = 500, message = "Description must not exceed 500 characters")
    private String description;

    private Long parentId;
}
