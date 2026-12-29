package com.abctech.crm.ticket.entity;

import com.abctech.crm.common.BaseEntity;
import com.abctech.crm.contact.entity.Contact;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

/**
 * Ticket entity - represents customer support tickets.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "tickets", indexes = {
    @Index(name = "idx_ticket_customer", columnList = "customer_id"),
    @Index(name = "idx_ticket_status", columnList = "status"),
    @Index(name = "idx_ticket_number", columnList = "ticket_number")
})
public class Ticket extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "contact_id")
    private Contact contact;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to_id")
    private User assignedTo;

    @Column(name = "ticket_number", nullable = false, unique = true, length = 100)
    private String ticketNumber;

    @Column(name = "title", nullable = false, length = 150)
    private String title;

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "status", nullable = false, length = 50)
    @Builder.Default
    private String status = "NEW"; // NEW, ASSIGNED, IN_PROGRESS, RESOLVED, CLOSED

    @Column(name = "priority", nullable = false, length = 20)
    @Builder.Default
    private String priority = "MEDIUM"; // LOW, MEDIUM, HIGH, URGENT
}
