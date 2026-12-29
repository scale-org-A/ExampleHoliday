package com.abctech.crm.dataSeed;

import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class LeadSeeder {

    private final LeadRepository leadRepository;
    private final UserRepository userRepository;

    public void seed() {
        if (leadRepository.count() > 0) {
            log.info("Leads already seeded. Skipping.");
            return;
        }

        log.info("Seeding system leads...");

        User sales = userRepository.findByUsername("sales").orElse(null);

        Lead l1 = Lead.builder()
                .title("Quan tam phan mem CRM")
                .firstName("Le")
                .lastName("Hoang")
                .email("lehoang@yahoo.com")
                .phone("0912345678")
                .company("Gia Long Co")
                .status("NEW")
                .source("FACEBOOK_ADS")
                .isConverted(false)
                .owner(sales)
                .build();

        Lead l2 = Lead.builder()
                .title("Nhu cau tu van giai phap Cloud")
                .firstName("Pham")
                .lastName("Minh")
                .email("phamminh@outlook.com")
                .phone("0987654321")
                .company("Minh Tam Group")
                .status("CONTACTED")
                .source("GOOGLE_SEARCH")
                .isConverted(false)
                .owner(sales)
                .build();

        leadRepository.save(l1);
        leadRepository.save(l2);

        log.info("Successfully seeded 2 leads.");
    }
}
