package com.abctech.crm.lead.specification;

import com.abctech.crm.lead.entity.Lead;
import org.springframework.data.jpa.domain.Specification;

public class LeadSpecification {

    private LeadSpecification() {}

    public static Specification<Lead> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Lead> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Lead> hasSource(String source) {
        return (root, query, cb) -> {
            if (source == null || source.isBlank()) return null;
            return cb.equal(root.get("source"), source);
        };
    }

    public static Specification<Lead> isConverted(Boolean isConverted) {
        return (root, query, cb) -> {
            if (isConverted == null) return null;
            return cb.equal(root.get("isConverted"), isConverted);
        };
    }

    public static Specification<Lead> hasOwner(Long ownerId) {
        return (root, query, cb) -> {
            if (ownerId == null) return null;
            return cb.equal(root.get("owner").get("id"), ownerId);
        };
    }

    public static Specification<Lead> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("title")), pattern),
                cb.like(cb.lower(root.get("firstName")), pattern),
                cb.like(cb.lower(root.get("lastName")), pattern),
                cb.like(cb.lower(root.get("email")), pattern),
                cb.like(cb.lower(root.get("company")), pattern),
                cb.like(root.get("phone"), pattern)
            );
        };
    }
}