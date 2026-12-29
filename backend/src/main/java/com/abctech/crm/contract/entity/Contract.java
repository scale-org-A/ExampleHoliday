package com.abctech.crm.contract.entity;

import com.abctech.crm.common.BaseEntity;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.quotation.entity.Quotation;
import com.abctech.crm.user.entity.User;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Contract entity.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "contracts", indexes = {
    @Index(name = "idx_contract_number", columnList = "contract_number")
})
public class Contract extends BaseEntity {

    @Column(name = "contract_number", nullable = false, unique = true, length = 50)
    private String contractNumber;

    @Column(name = "title", nullable = false, length = 255)
    private String title;

    @Column(name = "status", length = 50)
    private String status; // DRAFT, SIGNED, ACTIVE, EXPIRED, CANCELLED

    @Column(name = "value", precision = 18, scale = 2)
    private BigDecimal value;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "signed_date")
    private LocalDate signedDate;

    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quotation_id")
    private Quotation quotation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id")
    private User owner;
}