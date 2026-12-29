package com.abctech.crm.contract.specification;

import com.abctech.crm.contract.entity.Contract;
import org.springframework.data.jpa.domain.Specification;

public class ContractSpecification {

    private ContractSpecification() {}

    public static Specification<Contract> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Contract> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Contract> hasCustomer(Long customerId) {
        return (root, query, cb) -> {
            if (customerId == null) return null;
            return cb.equal(root.get("customer").get("id"), customerId);
        };
    }

    public static Specification<Contract> hasQuotation(Long quotationId) {
        return (root, query, cb) -> {
            if (quotationId == null) return null;
            return cb.equal(root.get("quotation").get("id"), quotationId);
        };
    }

    public static Specification<Contract> hasOwner(Long ownerId) {
        return (root, query, cb) -> {
            if (ownerId == null) return null;
            return cb.equal(root.get("owner").get("id"), ownerId);
        };
    }

    public static Specification<Contract> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("contractNumber")), pattern),
                cb.like(cb.lower(root.get("title")), pattern)
            );
        };
    }
}