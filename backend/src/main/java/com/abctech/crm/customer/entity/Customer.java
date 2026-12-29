package com.abctech.crm.customer.entity;

import com.abctech.crm.common.BaseEntity;
import com.abctech.crm.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

/**
 * Customer entity.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "customers", indexes = {
    @Index(name = "idx_customer_email", columnList = "email"),
    @Index(name = "idx_customer_phone", columnList = "phone")
})
public class Customer extends BaseEntity {

    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "email", unique = true, length = 255)
    private String email;

    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "company", length = 255)
    private String company;

    @Column(name = "address", length = 500)
    private String address;

    @Column(name = "status", length = 50)
    private String status; // NEW, ACTIVE, INACTIVE, BLOCKED

    @Column(name = "source", length = 100)
    private String source;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id")
    private User owner;
}
