package com.abctech.crm.contact.entity;

import com.abctech.crm.common.BaseEntity;
import com.abctech.crm.customer.entity.Customer;
import jakarta.persistence.*;
import lombok.*;

/**
 * Contact entity - represents a person contact belonging to a Customer.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "contacts", indexes = {
    @Index(name = "idx_contact_customer", columnList = "customer_id"),
    @Index(name = "idx_contact_email", columnList = "email")
})
public class Contact extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "email", length = 150)
    private String email;

    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "job_title", length = 100)
    private String jobTitle;

    @Column(name = "department", length = 100)
    private String department;

    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    public String getFullName() {
        return (firstName != null ? firstName : "") + " " + (lastName != null ? lastName : "");
    }
}
