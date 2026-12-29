package com.abctech.crm.audit.specification;

import com.abctech.crm.audit.entity.AuditLog;
import org.springframework.data.jpa.domain.Specification;

public class AuditLogSpecification {

    private AuditLogSpecification() {}

    public static Specification<AuditLog> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<AuditLog> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("action")), pattern),
                cb.like(cb.lower(root.get("entityType")), pattern),
                cb.like(cb.lower(root.get("performedBy")), pattern),
                cb.like(cb.lower(root.get("ipAddress")), pattern)
            );
        };
    }
}