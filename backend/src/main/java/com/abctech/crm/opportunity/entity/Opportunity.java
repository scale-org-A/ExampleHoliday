package com.abctech.crm.opportunity.entity;

import com.abctech.crm.common.BaseEntity;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Opportunity entity.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "opportunities", indexes = {
    @Index(name = "idx_opp_stage", columnList = "stage"),
    @Index(name = "idx_opp_status", columnList = "status")
})
public class Opportunity extends BaseEntity {

    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "amount", precision = 18, scale = 2)
    private BigDecimal amount;

    @Column(name = "stage", length = 50)
    private String stage; // PROSPECTING, QUALIFICATION, PROPOSAL, NEGOTIATION, WON, LOST

    @Column(name = "probability")
    private Integer probability; // 0 to 100 percentage

    @Column(name = "close_date")
    private LocalDate closeDate;

    @Column(name = "status", length = 50)
    private String status; // OPEN, CLOSED_WON, CLOSED_LOST

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lead_id")
    private Lead lead;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id")
    private User owner;
}
