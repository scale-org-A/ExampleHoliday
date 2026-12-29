package com.abctech.crm.lead.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * Request to convert a Lead to a Customer.
 */
@Data
public class ConvertLeadRequest {

    @NotBlank(message = "Status is required for new Customer")
    private String customerStatus; // ACTIVE, etc.

    private Long ownerId; // defaults to Lead owner if null
}