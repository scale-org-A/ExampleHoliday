package com.abctech.crm.dataSeed;

import com.abctech.crm.campaign.entity.Campaign;
import com.abctech.crm.campaign.repository.CampaignRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Seeder to pre-populate database with default marketing campaigns.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CampaignSeeder {

    private final CampaignRepository campaignRepository;

    public void seed() {
        log.info("Seeding default campaigns...");

        seedCampaign(
                "Summer Promotion 2026",
                "EMAIL",
                "ACTIVE",
                new BigDecimal("50000000.00"),
                new BigDecimal("200000000.00"),
                new BigDecimal("45000000.00"),
                LocalDate.now().minusDays(30),
                LocalDate.now().plusDays(60),
                "Email blast marketing campaign targeting new leads."
        );

        seedCampaign(
                "ABC Tech Seminar",
                "EVENT",
                "PLANNING",
                new BigDecimal("150000000.00"),
                new BigDecimal("500000000.00"),
                BigDecimal.ZERO,
                LocalDate.now().plusDays(30),
                LocalDate.now().plusDays(31),
                "Technical seminar to demonstrate ABC Tech products."
        );
    }

    private void seedCampaign(String name, String type, String status, BigDecimal budget, BigDecimal expectedRevenue, BigDecimal actualCost, LocalDate start, LocalDate end, String desc) {
        if (!campaignRepository.existsByNameAndIsDeletedFalse(name)) {
            Campaign campaign = Campaign.builder()
                    .name(name)
                    .type(type)
                    .status(status)
                    .budget(budget)
                    .expectedRevenue(expectedRevenue)
                    .actualCost(actualCost)
                    .startDate(start)
                    .endDate(end)
                    .description(desc)
                    .build();
            campaignRepository.save(campaign);
            log.info("Created campaign: {}", name);
        }
    }
}
