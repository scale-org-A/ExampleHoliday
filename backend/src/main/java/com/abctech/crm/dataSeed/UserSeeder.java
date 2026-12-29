package com.abctech.crm.dataSeed;

import com.abctech.crm.department.entity.Department;
import com.abctech.crm.department.repository.DepartmentRepository;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.role.repository.RoleRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

/**
 * Seeder to pre-populate database with default users (admin, manager, sales).
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class UserSeeder {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;

    public void seed() {
        log.info("Seeding system default users...");

        // 1. Seed Admin
        seedUser(
                "admin",
                "admin@abctech.com",
                "Admin@123",
                "System",
                "Administrator",
                "0912345678",
                "ADMIN",
                "Customer Support"
        );

        // 2. Seed Manager
        seedUser(
                "manager",
                "manager@abctech.com",
                "Manager@123",
                "Project",
                "Manager",
                "0987654321",
                "MANAGER",
                "Marketing Department"
        );

        // 3. Seed Sales
        seedUser(
                "sales",
                "sales@abctech.com",
                "Sales@123",
                "Sales",
                "Executive",
                "0333333333",
                "SALES",
                "Sales Department"
        );

        // 4. Seed Support
        seedUser(
                "support",
                "support@abctech.com",
                "Support@123",
                "Customer",
                "Support",
                "0933333333",
                "SUPPORT",
                "Customer Support"
        );

        // 5. Seed Marketing
        seedUser(
                "marketing",
                "marketing@abctech.com",
                "Marketing@123",
                "Marketing",
                "Specialist",
                "0944444444",
                "MARKETING",
                "Marketing Department"
        );

        // 6. Seed Director
        seedUser(
                "director",
                "director@abctech.com",
                "Director@123",
                "Company",
                "Director",
                "0955555555",
                "DIRECTOR",
                "Sales Department"
        );
    }

    private void seedUser(String username, String email, String password, String firstName, String lastName, String phone, String roleName, String departmentName) {
        if (!userRepository.existsByUsername(username) && !userRepository.existsByEmail(email)) {
            Optional<Role> roleOpt = roleRepository.findByName(roleName);
            if (roleOpt.isPresent()) {
                Set<Role> roles = new HashSet<>();
                roles.add(roleOpt.get());

                Department department = null;
                if (departmentName != null) {
                    department = departmentRepository.findAllNotDeleted().stream()
                            .filter(d -> d.getName().equalsIgnoreCase(departmentName))
                            .findFirst()
                            .orElse(null);
                }

                User user = User.builder()
                        .username(username)
                        .email(email)
                        .password(passwordEncoder.encode(password))
                        .firstName(firstName)
                        .lastName(lastName)
                        .phone(phone)
                        .isActive(true)
                        .roles(roles)
                        .department(department)
                        .failedAttempts(0)
                        .build();

                userRepository.save(user);
                log.info("Created user: {} with role {} and department {}", username, roleName, departmentName);
            } else {
                log.error("Role {} not found when seeding user {}", roleName, username);
            }
        } else {
            log.debug("User {} or email {} already exists.", username, email);
        }
    }
}
