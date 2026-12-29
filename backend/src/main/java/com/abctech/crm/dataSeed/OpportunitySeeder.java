package com.abctech.crm.dataSeed;

import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.opportunity.entity.Opportunity;
import com.abctech.crm.opportunity.repository.OpportunityRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class OpportunitySeeder {

    private final OpportunityRepository opportunityRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    public void seed() {
        if (opportunityRepository.count() > 0) {
            log.info("Opportunities already seeded. Skipping.");
            return;
        }

        log.info("Seeding system opportunities...");

        User sales = userRepository.findByUsername("sales").orElse(null);
        User manager = userRepository.findByUsername("manager").orElse(null);

        List<Customer> customers = customerRepository.findAll();
        if (customers.isEmpty()) {
            log.warn("No customers found for seeding opportunities.");
            return;
        }

        Customer c1 = customers.stream()
                .filter(c -> "nguyenvana@gmail.com".equals(c.getEmail()))
                .findFirst()
                .orElse(customers.get(0));

        Customer c3 = customers.stream()
                .filter(c -> "contact@hoabinh.com".equals(c.getEmail()))
                .findFirst()
                .orElse(customers.get(0));

        Opportunity o1 = Opportunity.builder()
                .name("Hop dong phan mem CRM 50 users")
                .description("Trien khai phan mem CRM cho phong kinh doanh")
                .amount(new BigDecimal("150000000.00"))
                .stage("PROPOSAL")
                .probability(70)
                .closeDate(LocalDate.now().plusMonths(1))
                .status("OPEN")
                .customer(c1)
                .owner(sales)
                .build();

        Opportunity o2 = Opportunity.builder()
                .name("Goi nang cap Cloud Server")
                .description("Nang cap dung luong SSD va RAM cho he thong Cloud")
                .amount(new BigDecimal("35000000.00"))
                .stage("QUALIFICATION")
                .probability(40)
                .closeDate(LocalDate.now().plusDays(15))
                .status("OPEN")
                .customer(c3)
                .owner(manager)
                .build();

        opportunityRepository.save(o1);
        opportunityRepository.save(o2);

        log.info("Successfully seeded 2 opportunities.");
    }
}
