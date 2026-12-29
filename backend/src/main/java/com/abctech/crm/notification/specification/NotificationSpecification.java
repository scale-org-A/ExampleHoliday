package com.abctech.crm.notification.specification;

import com.abctech.crm.notification.entity.Notification;
import org.springframework.data.jpa.domain.Specification;

/**
 * Notification JPA Specification for dynamic filtering.
 */
public class NotificationSpecification {

    private NotificationSpecification() {}

    /**
     * Filter by not-deleted records.
     */
    public static Specification<Notification> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    // TODO: Add more specification methods when module task is implemented
}
