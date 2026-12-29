package com.abctech.crm.dataSeed;

import com.abctech.crm.activity.entity.Activity;
import com.abctech.crm.activity.repository.ActivityRepository;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class ActivitySeeder {

    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;

    public void seed() {
        if (activityRepository.count() > 0) {
            log.info("Activities already seeded. Skipping.");
            return;
        }

        log.info("Seeding system activities...");

        User sales = userRepository.findByUsername("sales").orElse(null);

        List<Customer> customers = customerRepository.findAll();
        if (customers.isEmpty()) {
            log.warn("No customers found for seeding activities.");
            return;
        }

        Customer c1 = customers.stream()
                .filter(c -> "nguyenvana@gmail.com".equals(c.getEmail()))
                .findFirst()
                .orElse(customers.get(0));

        Activity a1 = Activity.builder()
                .title("Goi dien gioi thieu CRM")
                .description("Khach hang to ra quan tam, yeu cau gui bao gia qua email")
                .type("CALL")
                .status("HELD")
                .completedAt(LocalDateTime.now().minusDays(1))
                .user(sales)
                .customer(c1)
                .build();

        Activity a2 = Activity.builder()
                .title("Gui email bao gia chi tiet")
                .description("Da gui kem file bao gia phan mem 50 users")
                .type("EMAIL")
                .status("HELD")
                .completedAt(LocalDateTime.now())
                .user(sales)
                .customer(c1)
                .build();

        activityRepository.save(a1);
        activityRepository.save(a2);

        log.info("Successfully seeded 2 activities.");
    }
}
