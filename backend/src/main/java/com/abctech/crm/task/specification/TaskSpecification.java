package com.abctech.crm.task.specification;

import com.abctech.crm.task.entity.Task;
import org.springframework.data.jpa.domain.Specification;

public class TaskSpecification {

    private TaskSpecification() {}

    public static Specification<Task> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Task> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Task> hasPriority(String priority) {
        return (root, query, cb) -> {
            if (priority == null || priority.isBlank()) return null;
            return cb.equal(root.get("priority"), priority);
        };
    }

    public static Specification<Task> hasAssignedTo(Long assignedToId) {
        return (root, query, cb) -> {
            if (assignedToId == null) return null;
            return cb.equal(root.get("assignedTo").get("id"), assignedToId);
        };
    }

    public static Specification<Task> hasCustomer(Long customerId) {
        return (root, query, cb) -> {
            if (customerId == null) return null;
            return cb.equal(root.get("customer").get("id"), customerId);
        };
    }

    public static Specification<Task> hasLead(Long leadId) {
        return (root, query, cb) -> {
            if (leadId == null) return null;
            return cb.equal(root.get("lead").get("id"), leadId);
        };
    }

    public static Specification<Task> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("title")), pattern),
                cb.like(cb.lower(root.get("description")), pattern)
            );
        };
    }
}