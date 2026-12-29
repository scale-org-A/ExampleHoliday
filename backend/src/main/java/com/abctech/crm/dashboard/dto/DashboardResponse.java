package com.abctech.crm.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {

    private long totalCustomers;
    private long totalLeads;
    private long totalOpportunities;
    private long totalQuotations;
    private long totalContracts;
    private BigDecimal totalRevenue;

    private List<MonthlyStat> monthlyStats;
    private List<YearlyStat> yearlyStats;
    private List<TopSalesPerson> topSales;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MonthlyStat {
        private String month; // e.g., "2026-07" or "July"
        private BigDecimal revenue;
        private long contractCount;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class YearlyStat {
        private int year;
        private BigDecimal revenue;
        private long contractCount;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TopSalesPerson {
        private Long userId;
        private String username;
        private String fullName;
        private BigDecimal totalSales;
        private long contractCount;
    }
}