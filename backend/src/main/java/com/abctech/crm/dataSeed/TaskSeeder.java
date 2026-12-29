package com.abctech.crm.dataSeed;

import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.task.entity.Task;
import com.abctech.crm.task.repository.TaskRepository;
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
public class TaskSeeder {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;

    public void seed() {
        if (taskRepository.count() > 0) {
            log.info("Tasks already seeded. Skipping.");
            return;
        }

        log.info("Seeding system tasks...");

        User sales = userRepository.findByUsername("sales").orElse(null);
        User manager = userRepository.findByUsername("manager").orElse(null);

        List<Customer> customers = customerRepository.findAll();
        if (customers.isEmpty()) {
            log.warn("No customers found for seeding tasks.");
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

        Task t1 = Task.builder()
                .title("Goi dien tu van khach hang Nguyen Van A")
                .description("Gioi thieu chi tiet hon ve module Sales & Campaign")
                .status("PENDING")
                .priority("HIGH")
                .dueDate(LocalDateTime.now().plusDays(1))
                .assignedTo(sales)
                .customer(c1)
                .build();

        Task t2 = Task.builder()
                .title("Soan thao hop dong nang cap cloud server")
                .description("Gui ban du thao hop dong truoc thu 6")
                .status("IN_PROGRESS")
                .priority("MEDIUM")
                .dueDate(LocalDateTime.now().plusDays(3))
                .assignedTo(manager)
                .customer(c3)
                .build();

        taskRepository.save(t1);
        taskRepository.save(t2);

        log.info("Successfully seeded 2 tasks.");
    }
}
