package com.abctech.crm.dataSeed;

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
public class QuotationSeeder {

    private final QuotationRepository quotationRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    public void seed() {
        if (quotationRepository.count() > 0) {
            log.info("Quotations already seeded. Skipping.");
            return;
        }

        log.info("Seeding system quotations...");

        User sales = userRepository.findByUsername("sales").orElse(null);
        User manager = userRepository.findByUsername("manager").orElse(null);

        List<Customer> customers = customerRepository.findAll();
        if (customers.isEmpty()) {
            log.warn("No customers found for seeding quotations.");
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

        Quotation q1 = Quotation.builder()
                .quotationNumber("Q-2026-0001")
                .title("Bao gia phan mem CRM 50 users")
                .status("SENT")
                .totalAmount(new BigDecimal("150000000.00"))
                .discountAmount(new BigDecimal("15000000.00"))
                .taxAmount(new BigDecimal("13500000.00"))
                .finalAmount(new BigDecimal("148500000.00"))
                .validUntil(LocalDate.now().plusDays(30))
                .notes("Bao gia giam 10% trong thang nay")
                .customer(c1)
                .owner(sales)
                .build();

        Quotation q2 = Quotation.builder()
                .quotationNumber("Q-2026-0002")
                .title("Bao gia nang cap server cloud")
                .status("ACCEPTED")
                .totalAmount(new BigDecimal("35000000.00"))
                .discountAmount(BigDecimal.ZERO)
                .taxAmount(new BigDecimal("3500000.00"))
                .finalAmount(new BigDecimal("38500000.00"))
                .validUntil(LocalDate.now().plusDays(15))
                .notes("Bao gia tieu chuan")
                .customer(c3)
                .owner(manager)
                .build();

        quotationRepository.save(q1);
        quotationRepository.save(q2);

        log.info("Successfully seeded 2 quotations.");
    }
}
