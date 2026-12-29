package com.abctech.crm.audit.entity;

import com.abctech.crm.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

/**
 * AuditLog entity.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "audit_logs")
public class AuditLog extends BaseEntity {

    @Column(name = "action", nullable = false, length = 50)
    private String action;

    @Column(name = "entity_type", nullable = false, length = 100)
    private String entityType;

    @Column(name = "entity_id")
    private Long entityId;

    @Column(name = "old_value", columnDefinition = "TEXT")
    private String oldValue;

    @Column(name = "new_value", columnDefinition = "TEXT")
    private String newValue;

    @Column(name = "performed_by", length = 255)
    private String performedBy;

    @Column(name = "ip_address", length = 50)
    private String ipAddress;
}
