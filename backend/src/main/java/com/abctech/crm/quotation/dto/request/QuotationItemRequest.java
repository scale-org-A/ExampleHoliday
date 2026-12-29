package com.abctech.crm.quotation.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

/**
 * Request to create or update a Quotation Item.
 */
@Data
public class QuotationItemRequest {

    @NotBlank(message = "Product name is required")
    @Size(max = 150)
    private String productName;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;

    @NotNull(message = "Unit price is required")
    @DecimalMin(value = "0.0", message = "Unit price must be >= 0")
    private BigDecimal unitPrice;

    @DecimalMin(value = "0.0", message = "Discount must be >= 0")
    private BigDecimal discount = BigDecimal.ZERO;
}
