package com.abctech.crm.notification.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.notification.dto.request.CreateNotificationRequest;
import com.abctech.crm.notification.dto.response.NotificationResponse;
import org.springframework.data.domain.Pageable;
import java.util.List;

public interface NotificationService {
    NotificationResponse create(CreateNotificationRequest request);
    List<NotificationResponse> getMyNotifications(String username);
    NotificationResponse markAsRead(Long id);
    void markAllAsRead(String username);
    void delete(Long id);
}