package com.abctech.crm.contract.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class CreateContractRequest {

    @NotBlank(message = "Contract number is required")
    @Size(max = 50)
    private String contractNumber;

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    @NotBlank(message = "Status is required")
    @Size(max = 50)
    private String status; // DRAFT, SIGNED, ACTIVE, EXPIRED, CANCELLED

    @NotNull(message = "Value is required")
    @DecimalMin(value = "0.0")
    private BigDecimal value;

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate signedDate;
    private String notes;

    @NotNull(message = "Customer ID is required")
    private Long customerId;

    private Long quotationId;
    private Long ownerId;
}