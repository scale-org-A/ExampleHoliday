package com.abctech.crm.dataSeed;

import com.abctech.crm.notification.entity.Notification;
import com.abctech.crm.notification.repository.NotificationRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class NotificationSeeder {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public void seed() {
        if (notificationRepository.count() > 0) {
            log.info("Notifications already seeded. Skipping.");
            return;
        }

        log.info("Seeding system notifications...");

        User sales = userRepository.findByUsername("sales").orElse(null);
        User manager = userRepository.findByUsername("manager").orElse(null);

        Notification n1 = Notification.builder()
                .title("Cong viec sap het han")
                .message("Cong viec 'Soan thao hop dong' can hoan thanh som")
                .type("ALERT")
                .isRead(false)
                .user(manager)
                .build();

        Notification n2 = Notification.builder()
                .title("Co khach hang moi duoc phan cong")
                .message("Ban duoc phan cong quan ly khach hang Nguyen Van A")
                .type("ASSIGNMENT")
                .isRead(false)
                .user(sales)
                .build();

        notificationRepository.save(n1);
        notificationRepository.save(n2);

        log.info("Successfully seeded 2 notifications.");
    }
}
