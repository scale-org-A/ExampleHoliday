package com.abctech.crm.dataSeed;

import com.abctech.crm.audit.entity.AuditLog;
import com.abctech.crm.audit.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class AuditLogSeeder {

    private final AuditLogRepository auditLogRepository;

    public void seed() {
        if (auditLogRepository.count() > 0) {
            log.info("Audit logs already seeded. Skipping.");
            return;
        }

        log.info("Seeding system audit logs...");

        AuditLog a1 = AuditLog.builder()
                .action("LOGIN")
                .entityType("User")
                .entityId(1L)
                .performedBy("admin")
                .ipAddress("127.0.0.1")
                .newValue("Login successful")
                .build();

        AuditLog a2 = AuditLog.builder()
                .action("CREATE_CUSTOMER")
                .entityType("Customer")
                .entityId(1L)
                .performedBy("sales")
                .ipAddress("127.0.0.1")
                .newValue("Nguyen Van A")
                .build();

        auditLogRepository.save(a1);
        auditLogRepository.save(a2);

        log.info("Successfully seeded 2 audit logs.");
    }
}
