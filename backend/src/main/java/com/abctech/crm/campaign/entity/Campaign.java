package com.abctech.crm.campaign.entity;

import com.abctech.crm.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Campaign entity - represents marketing campaigns to track lead sources.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "campaigns", indexes = {
    @Index(name = "idx_campaign_status", columnList = "status"),
    @Index(name = "idx_campaign_type", columnList = "type")
})
public class Campaign extends BaseEntity {

    @Column(name = "name", nullable = false, unique = true, length = 150)
    private String name;

    @Column(name = "type", nullable = false, length = 50)
    private String type; // EMAIL, EVENT, SOCIAL_MEDIA, WEBINAR, DIRECT_MAIL, OTHER

    @Column(name = "status", nullable = false, length = 50)
    @Builder.Default
    private String status = "PLANNING"; // PLANNING, ACTIVE, PAUSED, COMPLETED, CANCELLED

    @Column(name = "budget", precision = 15, scale = 2)
    @Builder.Default
    private BigDecimal budget = BigDecimal.ZERO;

    @Column(name = "expected_revenue", precision = 15, scale = 2)
    @Builder.Default
    private BigDecimal expectedRevenue = BigDecimal.ZERO;

    @Column(name = "actual_cost", precision = 15, scale = 2)
    @Builder.Default
    private BigDecimal actualCost = BigDecimal.ZERO;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;
}
