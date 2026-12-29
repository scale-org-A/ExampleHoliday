package com.abctech.crm.opportunity.repository;

import com.abctech.crm.opportunity.entity.Opportunity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Opportunity JPA repository.
 */
@Repository
public interface OpportunityRepository extends
        JpaRepository<Opportunity, Long>,
        JpaSpecificationExecutor<Opportunity> {

    Optional<Opportunity> findByIdAndIsDeletedFalse(Long id);
}
