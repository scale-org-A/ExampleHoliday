package com.abctech.crm.dataSeed;

import com.abctech.crm.department.entity.Department;
import com.abctech.crm.department.repository.DepartmentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * Seeder to pre-populate database with default departments.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DepartmentSeeder {

    private final DepartmentRepository departmentRepository;

    public void seed() {
        log.info("Seeding default departments...");

        seedDepartment("Sales Department", "Handles sales reps and opportunity pipelines", null);
        seedDepartment("Marketing Department", "Handles campaigns and lead generations", null);
        seedDepartment("Customer Support", "Handles tickets and customer inquiries", null);
    }

    private void seedDepartment(String name, String description, Long parentId) {
        if (!departmentRepository.existsByNameAndIsDeletedFalse(name)) {
            Department parent = null;
            if (parentId != null) {
                parent = departmentRepository.findById(parentId).orElse(null);
            }
            Department department = Department.builder()
                    .name(name)
                    .description(description)
                    .parent(parent)
                    .build();
            departmentRepository.save(department);
            log.info("Created department: {}", name);
        }
    }
}
