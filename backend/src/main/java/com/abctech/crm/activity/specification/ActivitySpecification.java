package com.abctech.crm.activity.specification;

import com.abctech.crm.activity.entity.Activity;
import org.springframework.data.jpa.domain.Specification;

public class ActivitySpecification {

    private ActivitySpecification() {}

    public static Specification<Activity> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Activity> hasType(String type) {
        return (root, query, cb) -> {
            if (type == null || type.isBlank()) return null;
            return cb.equal(root.get("type"), type);
        };
    }

    public static Specification<Activity> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Activity> hasUser(Long userId) {
        return (root, query, cb) -> {
            if (userId == null) return null;
            return cb.equal(root.get("user").get("id"), userId);
        };
    }

    public static Specification<Activity> hasCustomer(Long customerId) {
        return (root, query, cb) -> {
            if (customerId == null) return null;
            return cb.equal(root.get("customer").get("id"), customerId);
        };
    }

    public static Specification<Activity> hasLead(Long leadId) {
        return (root, query, cb) -> {
            if (leadId == null) return null;
            return cb.equal(root.get("lead").get("id"), leadId);
        };
    }

    public static Specification<Activity> search(String keyword) {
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