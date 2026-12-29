package com.abctech.crm.role.repository;

import com.abctech.crm.role.entity.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Role JPA Repository.
 */
@Repository
public interface RoleRepository extends JpaRepository<Role, Long>, JpaSpecificationExecutor<Role> {

    Optional<Role> findByName(String name);

    boolean existsByName(String name);

    boolean existsByNameAndIdNot(String name, Long id);

    @Query("SELECT r FROM Role r WHERE r.isDeleted = false")
    Page<Role> findAllNotDeleted(Pageable pageable);

    @Query("SELECT r FROM Role r WHERE r.isDeleted = false AND r.isActive = true")
    List<Role> findAllActive();

    Optional<Role> findByIdAndIsDeletedFalse(Long id);
}
