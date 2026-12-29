package com.abctech.crm.quotation.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class CreateQuotationRequest {

    @NotBlank(message = "Quotation number is required")
    @Size(max = 50)
    private String quotationNumber;

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    @NotBlank(message = "Status is required")
    @Size(max = 50)
    private String status; // DRAFT, SENT, ACCEPTED, DECLINED, EXPIRED

    @NotNull(message = "Total amount is required")
    @DecimalMin(value = "0.0")
    private BigDecimal totalAmount;

    @DecimalMin(value = "0.0")
    private BigDecimal discountAmount = BigDecimal.ZERO;

    @DecimalMin(value = "0.0")
    private BigDecimal taxAmount = BigDecimal.ZERO;

    @NotNull(message = "Final amount is required")
    @DecimalMin(value = "0.0")
    private BigDecimal finalAmount;

    private LocalDate validUntil;

    private String notes;

    @NotNull(message = "Customer ID is required")
    private Long customerId;

    private Long opportunityId;

    private Long ownerId;

    private java.util.List<QuotationItemRequest> items;
}