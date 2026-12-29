package com.abctech.crm.opportunity.specification;

import com.abctech.crm.opportunity.entity.Opportunity;
import org.springframework.data.jpa.domain.Specification;

public class OpportunitySpecification {

    private OpportunitySpecification() {}

    public static Specification<Opportunity> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Opportunity> hasStage(String stage) {
        return (root, query, cb) -> {
            if (stage == null || stage.isBlank()) return null;
            return cb.equal(root.get("stage"), stage);
        };
    }

    public static Specification<Opportunity> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Opportunity> hasCustomer(Long customerId) {
        return (root, query, cb) -> {
            if (customerId == null) return null;
            return cb.equal(root.get("customer").get("id"), customerId);
        };
    }

    public static Specification<Opportunity> hasLead(Long leadId) {
        return (root, query, cb) -> {
            if (leadId == null) return null;
            return cb.equal(root.get("lead").get("id"), leadId);
        };
    }

    public static Specification<Opportunity> hasOwner(Long ownerId) {
        return (root, query, cb) -> {
            if (ownerId == null) return null;
            return cb.equal(root.get("owner").get("id"), ownerId);
        };
    }

    public static Specification<Opportunity> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("name")), pattern),
                cb.like(cb.lower(root.get("description")), pattern)
            );
        };
    }
}