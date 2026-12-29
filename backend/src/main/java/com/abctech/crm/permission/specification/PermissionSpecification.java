package com.abctech.crm.permission.specification;

import com.abctech.crm.permission.entity.Permission;
import org.springframework.data.jpa.domain.Specification;

/**
 * Permission JPA Specification for dynamic filtering.
 */
public class PermissionSpecification {

    private PermissionSpecification() {}

    /**
     * Filter by not-deleted records.
     */
    public static Specification<Permission> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // TODO: Add more specification methods when module task is implemented
}
