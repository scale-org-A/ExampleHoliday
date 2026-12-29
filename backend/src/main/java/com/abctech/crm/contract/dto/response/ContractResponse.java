package com.abctech.crm.contract.dto.response;

import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.quotation.dto.response.QuotationResponse;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContractResponse {
    private Long id;
    private String contractNumber;
    private String title;
    private String status;
    private BigDecimal value;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate signedDate;
    private String notes;
    private CustomerResponse customer;
    private QuotationResponse quotation;
    private OwnerInfo owner;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OwnerInfo {
        private Long id;
        private String username;
        private String fullName;
    }
}