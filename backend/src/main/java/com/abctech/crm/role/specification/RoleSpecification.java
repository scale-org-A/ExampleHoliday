package com.abctech.crm.role.specification;

import com.abctech.crm.role.entity.Role;
import org.springframework.data.jpa.domain.Specification;

/**
 * Role JPA Specification for dynamic filtering.
 */
public class RoleSpecification {

    private RoleSpecification() {}

    /**
     * Filter by not-deleted records.
     */
    public static Specification<Role> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // TODO: Add more specification methods when module task is implemented
}
