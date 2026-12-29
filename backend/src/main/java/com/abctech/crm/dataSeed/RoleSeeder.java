package com.abctech.crm.dataSeed;

import com.abctech.crm.permission.entity.Permission;
import com.abctech.crm.permission.repository.PermissionRepository;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.role.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Seeder to pre-populate database with default roles (ADMIN, MANAGER, SALES).
 * Assigns appropriate permissions to each role.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class RoleSeeder {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;

    public void seed() {
        log.info("Seeding system roles and assigning permissions...");

        // Fetch all seeded permissions
        List<Permission> allPermissions = permissionRepository.findAll();

        // 1. ADMIN Role
        seedRole("ADMIN", "System Administrator with full permissions", allPermissions);

        // 2. MANAGER Role
        // Manager permissions: read/create/update users, read/create/update customers, read roles
        Set<Permission> managerPermissions = new HashSet<>();
        for (Permission p : allPermissions) {
            String name = p.getName();
            if (name.startsWith("USER_READ") || name.startsWith("USER_CREATE") || name.startsWith("USER_UPDATE")
                    || name.startsWith("CUSTOMER_") || name.startsWith("ROLE_READ")) {
                managerPermissions.add(p);
            }
        }
        seedRole("MANAGER", "Manager with access to customers and user lists", managerPermissions);

        // 3. SALES Role
        // Sales permissions: read/create/update customers
        Set<Permission> salesPermissions = new HashSet<>();
        for (Permission p : allPermissions) {
            String name = p.getName();
            if (name.startsWith("CUSTOMER_") && !name.contains("DELETE")) {
                salesPermissions.add(p);
            }
        }
        seedRole("SALES", "Sales Executive focused on customer management", salesPermissions);

        // 4. SUPPORT Role
        // Support permissions: read/create/update customers
        Set<Permission> supportPermissions = new HashSet<>();
        for (Permission p : allPermissions) {
            String name = p.getName();
            if (name.startsWith("CUSTOMER_") && !name.contains("DELETE")) {
                supportPermissions.add(p);
            }
        }
        seedRole("SUPPORT", "Customer Support Executive with customer creation rights", supportPermissions);

        // 5. MARKETING Role
        // Marketing permissions: read/create/update leads
        Set<Permission> marketingPermissions = new HashSet<>();
        for (Permission p : allPermissions) {
            String name = p.getName();
            if (name.startsWith("LEAD_") && !name.contains("CONVERT")) {
                marketingPermissions.add(p);
            }
        }
        seedRole("MARKETING", "Marketing Specialist focused on lead generation", marketingPermissions);

        // 6. DIRECTOR Role
        // Director permissions: read-only access across modules
        Set<Permission> directorPermissions = new HashSet<>();
        for (Permission p : allPermissions) {
            String name = p.getName();
            if (name.contains("READ") || name.contains("LIST") || name.contains("DETAIL") || name.contains("VIEW")) {
                directorPermissions.add(p);
            }
        }
        seedRole("DIRECTOR", "Executive Director with read-only dashboard access", directorPermissions);
    }

    private void seedRole(String name, String description, Collection<Permission> permissions) {
        Role role = roleRepository.findByName(name).orElse(null);
        if (role == null) {
            role = Role.builder()
                    .name(name)
                    .description(description)
                    .isActive(true)
                    .permissions(new HashSet<>(permissions))
                    .build();
            roleRepository.save(role);
            log.info("Created role: {}", name);
        } else {
            // Update permissions to keep it sync in case they changed
            role.setPermissions(new HashSet<>(permissions));
            roleRepository.save(role);
            log.debug("Role {} already exists. Synchronized permissions.", name);
        }
    }
}
