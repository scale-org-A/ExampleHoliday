package com.abctech.crm.contract.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;

@Data
public class RenewContractRequest {

    @NotNull(message = "New end date is required")
    private LocalDate newEndDate;
    private String notes;
}