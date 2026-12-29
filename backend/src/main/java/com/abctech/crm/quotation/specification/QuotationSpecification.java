package com.abctech.crm.quotation.specification;

import com.abctech.crm.quotation.entity.Quotation;
import org.springframework.data.jpa.domain.Specification;

public class QuotationSpecification {

    private QuotationSpecification() {}

    public static Specification<Quotation> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Quotation> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Quotation> hasCustomer(Long customerId) {
        return (root, query, cb) -> {
            if (customerId == null) return null;
            return cb.equal(root.get("customer").get("id"), customerId);
        };
    }

    public static Specification<Quotation> hasOpportunity(Long opportunityId) {
        return (root, query, cb) -> {
            if (opportunityId == null) return null;
            return cb.equal(root.get("opportunity").get("id"), opportunityId);
        };
    }

    public static Specification<Quotation> hasOwner(Long ownerId) {
        return (root, query, cb) -> {
            if (ownerId == null) return null;
            return cb.equal(root.get("owner").get("id"), ownerId);
        };
    }

    public static Specification<Quotation> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("quotationNumber")), pattern),
                cb.like(cb.lower(root.get("title")), pattern)
            );
        };
    }
}