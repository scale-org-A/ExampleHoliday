package com.abctech.crm.campaign.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request to create a Campaign.
 */
@Data
public class CreateCampaignRequest {

    @NotBlank(message = "Campaign name is required")
    @Size(max = 150, message = "Name must not exceed 150 characters")
    private String name;

    @NotBlank(message = "Campaign type is required")
    @Size(max = 50)
    private String type; // EMAIL, EVENT, SOCIAL_MEDIA, WEBINAR, DIRECT_MAIL, OTHER

    @Size(max = 50)
    private String status; // PLANNING, ACTIVE, PAUSED, COMPLETED, CANCELLED

    @DecimalMin(value = "0.0", message = "Budget must be >= 0")
    private BigDecimal budget;

    @DecimalMin(value = "0.0", message = "Expected revenue must be >= 0")
    private BigDecimal expectedRevenue;

    @DecimalMin(value = "0.0", message = "Actual cost must be >= 0")
    private BigDecimal actualCost;

    private LocalDate startDate;

    private LocalDate endDate;

    private String description;
}
