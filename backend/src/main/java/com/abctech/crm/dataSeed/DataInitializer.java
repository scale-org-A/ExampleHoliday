package com.abctech.crm.dataSeed;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Executes seeder components in the correct order on application startup.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final PermissionSeeder permissionSeeder;
    private final RoleSeeder roleSeeder;
    private final DepartmentSeeder departmentSeeder;
    private final UserSeeder userSeeder;
    private final CampaignSeeder campaignSeeder;
    private final CustomerSeeder customerSeeder;
    private final LeadSeeder leadSeeder;
    private final OpportunitySeeder opportunitySeeder;
    private final QuotationSeeder quotationSeeder;
    private final ContractSeeder contractSeeder;
    private final TaskSeeder taskSeeder;
    private final ActivitySeeder activitySeeder;
    private final NotificationSeeder notificationSeeder;
    private final AuditLogSeeder auditLogSeeder;

    @Override
    public void run(String... args) throws Exception {
        log.info("Starting database initialization/seeding process...");
        try {
            // Seed permissions first
            permissionSeeder.seed();

            // Seed roles next (roles assign permissions)
            roleSeeder.seed();

            // Seed departments
            departmentSeeder.seed();

            // Seed users last (users assign roles/departments)
            userSeeder.seed();

            // Seed campaigns
            campaignSeeder.seed();

            // Seed customers
            customerSeeder.seed();

            // Seed leads
            leadSeeder.seed();

            // Seed opportunities
            opportunitySeeder.seed();

            // Seed quotations
            quotationSeeder.seed();

            // Seed contracts
            contractSeeder.seed();

            // Seed tasks
            taskSeeder.seed();

            // Seed activities
            activitySeeder.seed();

            // Seed notifications
            notificationSeeder.seed();

            // Seed audit logs
            auditLogSeeder.seed();

            log.info("Database initialization completed successfully.");
        } catch (Exception e) {
            log.error("Error during database seeding process: ", e);
        }
    }
}

