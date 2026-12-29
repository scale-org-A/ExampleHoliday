package com.abctech.crm.quotation.dto.response;

import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.opportunity.dto.response.OpportunityResponse;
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
public class QuotationResponse {
    private Long id;
    private String quotationNumber;
    private String title;
    private String status;
    private BigDecimal totalAmount;
    private BigDecimal discountAmount;
    private BigDecimal taxAmount;
    private BigDecimal finalAmount;
    private LocalDate validUntil;
    private String notes;
    private CustomerResponse customer;
    private OpportunityResponse opportunity;
    private OwnerInfo owner;
    private java.util.List<QuotationItemResponse> items;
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