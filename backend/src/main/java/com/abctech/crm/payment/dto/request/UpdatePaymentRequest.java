package com.abctech.crm.payment.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request to update a Payment.
 */
@Data
public class UpdatePaymentRequest {

    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    private BigDecimal amount;

    private LocalDate paymentDate;

    @Size(max = 50)
    private String paymentMethod;

    @Size(max = 50)
    private String status;

    private String notes;
}
