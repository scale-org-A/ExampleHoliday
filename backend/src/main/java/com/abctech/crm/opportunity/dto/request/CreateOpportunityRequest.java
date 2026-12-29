package com.abctech.crm.opportunity.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request to create an Opportunity.
 */
@Data
public class CreateOpportunityRequest {

    @NotBlank(message = "Opportunity name is required")
    @Size(max = 255)
    private String name;

    private String description;

    @DecimalMin(value = "0.0", message = "Amount cannot be negative")
    private BigDecimal amount;

    @NotBlank(message = "Stage is required")
    @Size(max = 50)
    private String stage; // PROSPECTING, QUALIFICATION, PROPOSAL, NEGOTIATION, WON, LOST

    @Min(value = 0)
    @Max(value = 100)
    private Integer probability;

    private LocalDate closeDate;

    @Size(max = 50)
    private String status; // OPEN, CLOSED_WON, CLOSED_LOST

    private Long customerId;

    private Long leadId;

    private Long ownerId;
}