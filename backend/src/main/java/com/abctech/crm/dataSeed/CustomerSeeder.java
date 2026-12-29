package com.abctech.crm.dataSeed;

import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class CustomerSeeder {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    public void seed() {
        if (customerRepository.count() > 0) {
            log.info("Customers already seeded. Skipping.");
            return;
        }

        log.info("Seeding system customers...");

        User sales = userRepository.findByUsername("sales").orElse(null);
        User manager = userRepository.findByUsername("manager").orElse(null);

        Customer c1 = Customer.builder()
                .name("Nguyen Van A")
                .email("nguyenvana@gmail.com")
                .phone("0901234567")
                .company("ABC Tech Ltd")
                .address("123 Nguyen Hue, Quan 1, HCMC")
                .status("ACTIVE")
                .source("WEBSITE")
                .owner(sales)
                .build();

        Customer c2 = Customer.builder()
                .name("Tran Thi B")
                .email("tranthib@gmail.com")
                .phone("0902345678")
                .company("XYZ Corp")
                .address("456 Le Loi, Quan 1, HCMC")
                .status("ACTIVE")
                .source("REFERRAL")
                .owner(sales)
                .build();

        Customer c3 = Customer.builder()
                .name("Cong ty Hoa Binh")
                .email("contact@hoabinh.com")
                .phone("02838383838")
                .company("Hoa Binh Construction")
                .address("789 Dien Bien Phu, Binh Thanh, HCMC")
                .status("ACTIVE")
                .source("COLD_CALL")
                .owner(manager)
                .build();

        customerRepository.save(c1);
        customerRepository.save(c2);
        customerRepository.save(c3);

        log.info("Successfully seeded 3 customers.");
    }
}
