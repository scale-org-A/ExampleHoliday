package com.abctech.crm.customer.dto;

import com.abctech.crm.customer.entity.CustomerStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String company;
    private String address;
    private String city;
    private String country;
    private CustomerStatus status;
    private String notes;
    private AssignedUserInfo assignedTo;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AssignedUserInfo {
        private Long id;
        private String username;
        private String fullName;
        private String email;
    }
}
