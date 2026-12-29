package com.abctech.crm.permission.repository;

import com.abctech.crm.permission.entity.Permission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

/**
 * Permission JPA Repository.
 */
@Repository
public interface PermissionRepository extends JpaRepository<Permission, Long>, JpaSpecificationExecutor<Permission> {

    Optional<Permission> findByName(String name);

    boolean existsByName(String name);

    boolean existsByNameAndIdNot(String name, Long id);

    @Query("SELECT p FROM Permission p WHERE p.isDeleted = false")
    Page<Permission> findAllNotDeleted(Pageable pageable);

    @Query("SELECT p FROM Permission p WHERE p.isDeleted = false")
    List<Permission> findAllActive();

    Optional<Permission> findByIdAndIsDeletedFalse(Long id);

    List<Permission> findByIdIn(Set<Long> ids);
}
