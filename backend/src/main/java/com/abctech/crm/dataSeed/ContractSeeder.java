package com.abctech.crm.dataSeed;

import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.repository.ContractRepository;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.quotation.entity.Quotation;
import com.abctech.crm.quotation.repository.QuotationRepository;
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
public class ContractSeeder {

    private final ContractRepository contractRepository;
    private final CustomerRepository customerRepository;
    private final QuotationRepository quotationRepository;
    private final UserRepository userRepository;

    public void seed() {
        if (contractRepository.count() > 0) {
            log.info("Contracts already seeded. Skipping.");
            return;
        }

        log.info("Seeding system contracts...");

        User sales = userRepository.findByUsername("sales").orElse(null);
        User manager = userRepository.findByUsername("manager").orElse(null);

        List<Customer> customers = customerRepository.findAll();
        List<Quotation> quotations = quotationRepository.findAll();
        if (customers.isEmpty() || quotations.isEmpty()) {
            log.warn("No customers or quotations found for seeding contracts.");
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

        Quotation q1 = quotations.stream()
                .filter(q -> "Q-2026-0001".equals(q.getQuotationNumber()))
                .findFirst()
                .orElse(quotations.get(0));

        Quotation q2 = quotations.stream()
                .filter(q -> "Q-2026-0002".equals(q.getQuotationNumber()))
                .findFirst()
                .orElse(quotations.get(0));

        Contract con1 = Contract.builder()
                .contractNumber("CON-2026-0001")
                .title("Hop dong phan mem CRM 50 users")
                .status("ACTIVE")
                .value(new BigDecimal("148500000.00"))
                .startDate(LocalDate.now())
                .endDate(LocalDate.now().plusYears(1))
                .signedDate(LocalDate.now())
                .notes("Da thu du 100% gia tri hop dong")
                .customer(c1)
                .quotation(q1)
                .owner(sales)
                .build();

        Contract con2 = Contract.builder()
                .contractNumber("CON-2026-0002")
                .title("Hop dong thue cloud server")
                .status("DRAFT")
                .value(new BigDecimal("38500000.00"))
                .startDate(LocalDate.now())
                .endDate(LocalDate.now().plusMonths(6))
                .notes("Dang cho ky duyet")
                .customer(c3)
                .quotation(q2)
                .owner(manager)
                .build();

        contractRepository.save(con1);
        contractRepository.save(con2);

        log.info("Successfully seeded 2 contracts.");
    }
}
