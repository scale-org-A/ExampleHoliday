package com.abctech.crm.notification.service.impl;

import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.notification.dto.request.CreateNotificationRequest;
import com.abctech.crm.notification.dto.response.NotificationResponse;
import com.abctech.crm.notification.entity.Notification;
import com.abctech.crm.notification.mapper.NotificationMapper;
import com.abctech.crm.notification.repository.NotificationRepository;
import com.abctech.crm.notification.service.NotificationService;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final NotificationMapper notificationMapper;
    
    @org.springframework.beans.factory.annotation.Autowired(required = false)
    private org.springframework.messaging.simp.SimpMessagingTemplate messagingTemplate;

    @Override
    public NotificationResponse create(CreateNotificationRequest request) {
        User user = userRepository.findByIdAndIsDeletedFalse(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", request.getUserId()));

        Notification notification = Notification.builder()
                .title(request.getTitle())
                .message(request.getMessage())
                .type(request.getType())
                .isRead(false)
                .user(user)
                .build();

        Notification saved = notificationRepository.save(notification);
        NotificationResponse response = notificationMapper.toResponse(saved);
        
        if (messagingTemplate != null) {
            try {
                messagingTemplate.convertAndSend("/topic/notifications/" + user.getUsername(), response);
            } catch (Exception e) {
                log.warn("Could not send WebSocket notification: {}", e.getMessage());
            }
        }

        log.info("Notification created for user: {}", user.getUsername());
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponse> getMyNotifications(String username) {
        User user = userRepository.findByEmailOrUsernameAndNotDeleted(username)
                .orElseThrow(() -> new ResourceNotFoundException("User " + username + " not found"));

        return notificationRepository.findByUserIdAndIsDeletedFalseOrderByCreatedAtDesc(user.getId()).stream()
                .map(notificationMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public NotificationResponse markAsRead(Long id) {
        Notification notification = notificationRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification", id));

        notification.setIsRead(true);
        notification.setReadAt(LocalDateTime.now());
        Notification saved = notificationRepository.save(notification);
        return notificationMapper.toResponse(saved);
    }

    @Override
    public void markAllAsRead(String username) {
        User user = userRepository.findByEmailOrUsernameAndNotDeleted(username)
                .orElseThrow(() -> new ResourceNotFoundException("User " + username + " not found"));

        List<Notification> unread = notificationRepository.findByUserIdAndIsDeletedFalseOrderByCreatedAtDesc(user.getId())
                .stream()
                .filter(n -> !n.getIsRead())
                .collect(Collectors.toList());

        for (Notification n : unread) {
            n.setIsRead(true);
            n.setReadAt(LocalDateTime.now());
        }
        notificationRepository.saveAll(unread);
        log.info("Marked all notifications as read for user: {}", username);
    }

    @Override
    public void delete(Long id) {
        Notification notification = notificationRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification", id));
        notification.setIsDeleted(true);
        notificationRepository.save(notification);
    }
}