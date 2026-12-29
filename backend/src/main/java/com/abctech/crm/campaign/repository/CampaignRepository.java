package com.abctech.crm.campaign.repository;

import com.abctech.crm.campaign.entity.Campaign;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Campaign JPA repository.
 */
@Repository
public interface CampaignRepository extends
        JpaRepository<Campaign, Long>,
        JpaSpecificationExecutor<Campaign> {

    Optional<Campaign> findByIdAndIsDeletedFalse(Long id);

    boolean existsByNameAndIsDeletedFalse(String name);

    boolean existsByNameAndIdNotAndIsDeletedFalse(String name, Long id);

    @Query("SELECT c FROM Campaign c WHERE c.isDeleted = false ORDER BY c.createdAt DESC")
    List<Campaign> findAllActive();

    Page<Campaign> findAllByIsDeletedFalse(Pageable pageable);
}
