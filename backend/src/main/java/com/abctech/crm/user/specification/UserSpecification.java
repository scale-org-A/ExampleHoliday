package com.abctech.crm.user.specification;

import com.abctech.crm.user.entity.User;
import org.springframework.data.jpa.domain.Specification;

/**
 * User JPA Specification for dynamic filtering.
 */
public class UserSpecification {

    private UserSpecification() {}

    /**
     * Filter by not-deleted records.
     */
    public static Specification<User> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // TODO: Add more specification methods when module task is implemented
}
