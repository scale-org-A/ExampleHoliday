package com.abctech.crm.notification.repository;

import com.abctech.crm.notification.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long>, JpaSpecificationExecutor<Notification> {
    Optional<Notification> findByIdAndIsDeletedFalse(Long id);
    List<Notification> findByUserIdAndIsDeletedFalseOrderByCreatedAtDesc(Long userId);
}