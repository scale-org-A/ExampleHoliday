package com.abctech.crm.opportunity.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request to update an Opportunity.
 */
@Data
public class UpdateOpportunityRequest {

    @NotBlank(message = "Opportunity name is required")
    @Size(max = 255)
    private String name;

    private String description;

    @DecimalMin(value = "0.0", message = "Amount cannot be negative")
    private BigDecimal amount;

    @NotBlank(message = "Stage is required")
    @Size(max = 50)
    private String stage;

    @Min(value = 0)
    @Max(value = 100)
    private Integer probability;

    private LocalDate closeDate;

    @Size(max = 50)
    private String status;

    private Long customerId;

    private Long leadId;

    private Long ownerId;
}