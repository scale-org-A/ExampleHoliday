package com.abctech.crm.campaign.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request to update a Campaign.
 */
@Data
public class UpdateCampaignRequest {

    @Size(max = 150, message = "Name must not exceed 150 characters")
    private String name;

    @Size(max = 50)
    private String type;

    @Size(max = 50)
    private String status;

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
