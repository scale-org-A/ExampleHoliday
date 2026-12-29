package com.abctech.crm.payment.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request to create a Payment installment.
 */
@Data
public class CreatePaymentRequest {

    @NotNull(message = "Contract ID is required")
    private Long contractId;

    @NotBlank(message = "Payment number is required")
    @Size(max = 100)
    private String paymentNumber;

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    private BigDecimal amount;

    @NotNull(message = "Payment date is required")
    private LocalDate paymentDate;

    @NotBlank(message = "Payment method is required")
    @Size(max = 50)
    private String paymentMethod; // BANK_TRANSFER, CASH, CREDIT_CARD, OTHER

    @Size(max = 50)
    private String status; // PENDING, COMPLETED, FAILED, REFUNDED

    private String notes;
}
