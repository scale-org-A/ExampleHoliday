package com.abctech.crm.customer.specification;

import com.abctech.crm.customer.entity.Customer;
import org.springframework.data.jpa.domain.Specification;

public class CustomerSpecification {

    private CustomerSpecification() {}

    public static Specification<Customer> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("isDeleted"), false);
    }

    public static Specification<Customer> hasStatus(String status) {
        return (root, query, cb) -> {
            if (status == null || status.isBlank()) return null;
            return cb.equal(root.get("status"), status);
        };
    }

    public static Specification<Customer> hasSource(String source) {
        return (root, query, cb) -> {
            if (source == null || source.isBlank()) return null;
            return cb.equal(root.get("source"), source);
        };
    }

    public static Specification<Customer> hasOwner(Long ownerId) {
        return (root, query, cb) -> {
            if (ownerId == null) return null;
            return cb.equal(root.get("owner").get("id"), ownerId);
        };
    }

    public static Specification<Customer> search(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return null;
            String pattern = "%" + keyword.toLowerCase() + "%";
            return cb.or(
                cb.like(cb.lower(root.get("name")), pattern),
                cb.like(cb.lower(root.get("email")), pattern),
                cb.like(cb.lower(root.get("company")), pattern),
                cb.like(root.get("phone"), pattern)
            );
        };
    }
}