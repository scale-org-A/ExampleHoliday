package com.abctech.crm.dataSeed;

import com.abctech.crm.permission.entity.Permission;
import com.abctech.crm.permission.repository.PermissionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Seeder to pre-populate database with default permissions.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class PermissionSeeder {

    private final PermissionRepository permissionRepository;

    private static final List<PermissionInfo> DEFAULT_PERMISSIONS = List.of(
            // User Permissions
            new PermissionInfo("USER_READ", "Permission to view users list & details", "User", "READ"),
            new PermissionInfo("USER_CREATE", "Permission to create new user accounts", "User", "CREATE"),
            new PermissionInfo("USER_UPDATE", "Permission to edit existing users", "User", "UPDATE"),
            new PermissionInfo("USER_DELETE", "Permission to delete user accounts", "User", "DELETE"),

            // Role Permissions
            new PermissionInfo("ROLE_READ", "Permission to view system roles", "Role", "READ"),
            new PermissionInfo("ROLE_CREATE", "Permission to create custom roles", "Role", "CREATE"),
            new PermissionInfo("ROLE_UPDATE", "Permission to edit roles & assign permissions", "Role", "UPDATE"),
            new PermissionInfo("ROLE_DELETE", "Permission to delete custom roles", "Role", "DELETE"),

            // Customer Permissions
            new PermissionInfo("CUSTOMER_READ", "Permission to view customer records", "Customer", "READ"),
            new PermissionInfo("CUSTOMER_CREATE", "Permission to add new customers", "Customer", "CREATE"),
            new PermissionInfo("CUSTOMER_UPDATE", "Permission to edit customer profile", "Customer", "UPDATE"),
            new PermissionInfo("CUSTOMER_DELETE", "Permission to delete customer records", "Customer", "DELETE")
    );

    public void seed() {
        log.info("Seeding system permissions...");
        int count = 0;
        for (PermissionInfo pInfo : DEFAULT_PERMISSIONS) {
            if (!permissionRepository.existsByName(pInfo.name)) {
                Permission permission = Permission.builder()
                        .name(pInfo.name)
                        .description(pInfo.description)
                        .resource(pInfo.resource)
                        .action(pInfo.action)
                        .build();
                permissionRepository.save(permission);
                count++;
            }
        }
        if (count > 0) {
            log.info("Successfully seeded {} new permissions.", count);
        } else {
            log.info("All permissions already exist in the system.");
        }
    }

    private static class PermissionInfo {
        String name;
        String description;
        String resource;
        String action;

        PermissionInfo(String name, String description, String resource, String action) {
            this.name = name;
            this.description = description;
            this.resource = resource;
            this.action = action;
        }
    }
}
