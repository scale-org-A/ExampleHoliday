package com.abctech.crm.opportunity.dto.response;

import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.lead.dto.response.LeadResponse;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Opportunity response details.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class OpportunityResponse {

    private Long id;
    private String name;
    private String description;
    private BigDecimal amount;
    private String stage;
    private Integer probability;
    private LocalDate closeDate;
    private String status;
    private CustomerResponse customer;
    private LeadResponse lead;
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
        private String email;
    }
}