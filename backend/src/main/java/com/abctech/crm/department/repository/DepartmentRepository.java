package com.abctech.crm.department.repository;

import com.abctech.crm.department.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Department JPA repository.
 */
@Repository
public interface DepartmentRepository extends
        JpaRepository<Department, Long>,
        JpaSpecificationExecutor<Department> {

    Optional<Department> findByIdAndIsDeletedFalse(Long id);

    boolean existsByNameAndIsDeletedFalse(String name);

    boolean existsByNameAndIdNotAndIsDeletedFalse(String name, Long id);

    @Query("SELECT d FROM Department d WHERE d.isDeleted = false ORDER BY d.name ASC")
    List<Department> findAllNotDeleted();
}
