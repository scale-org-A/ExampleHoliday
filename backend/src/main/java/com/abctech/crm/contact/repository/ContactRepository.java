package com.abctech.crm.contact.repository;

import com.abctech.crm.contact.entity.Contact;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Contact JPA repository.
 */
@Repository
public interface ContactRepository extends
        JpaRepository<Contact, Long>,
        JpaSpecificationExecutor<Contact> {

    Optional<Contact> findByIdAndIsDeletedFalse(Long id);

    @Query("SELECT c FROM Contact c WHERE c.customer.id = :customerId AND c.isDeleted = false ORDER BY c.firstName ASC")
    List<Contact> findByCustomerIdAndIsDeletedFalse(@Param("customerId") Long customerId);

    Page<Contact> findAllByCustomerIdAndIsDeletedFalse(Long customerId, Pageable pageable);
}
