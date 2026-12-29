package com.abctech.crm.lead.repository;

import com.abctech.crm.lead.entity.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Lead JPA repository.
 */
@Repository
public interface LeadRepository extends
        JpaRepository<Lead, Long>,
        JpaSpecificationExecutor<Lead> {

    Optional<Lead> findByIdAndIsDeletedFalse(Long id);

    boolean existsByEmailAndIsDeletedFalse(String email);

    boolean existsByEmailAndIdNotAndIsDeletedFalse(String email, Long id);
}
