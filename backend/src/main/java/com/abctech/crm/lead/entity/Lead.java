package com.abctech.crm.lead.entity;

import com.abctech.crm.common.BaseEntity;
import com.abctech.crm.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import com.abctech.crm.campaign.entity.Campaign;

/**
 * Lead entity.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "leads", indexes = {
    @Index(name = "idx_lead_email", columnList = "email"),
    @Index(name = "idx_lead_status", columnList = "status")
})
public class Lead extends BaseEntity {

    @Column(name = "title", nullable = false, length = 255)
    private String title;

    @Column(name = "first_name", length = 100)
    private String firstName;

    @Column(name = "last_name", length = 100)
    private String lastName;

    @Column(name = "email", length = 255)
    private String email;

    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "company", length = 255)
    private String company;

    @Column(name = "status", length = 50)
    private String status; // NEW, CONTACTED, QUALIFIED, UNQUALIFIED, CONVERTED

    @Column(name = "source", length = 100)
    private String source;

    @Column(name = "is_converted", nullable = false)
    @Builder.Default
    private Boolean isConverted = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "campaign_id")
    private Campaign campaign;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id")
    private User owner;

    public String getFullName() {
        if (firstName == null && lastName == null) return null;
        return (firstName != null ? firstName : "") + " " + (lastName != null ? lastName : "");
    }
}
