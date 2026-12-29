package com.abctech.crm.activity.dto.response;

import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.lead.dto.response.LeadResponse;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ActivityResponse {
    private Long id;
    private String title;
    private String description;
    private String type;
    private String status;
    private LocalDateTime dueDate;
    private LocalDateTime completedAt;
    private ActivityUser user;
    private CustomerResponse customer;
    private LeadResponse lead;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ActivityUser {
        private Long id;
        private String username;
        private String fullName;
    }
}