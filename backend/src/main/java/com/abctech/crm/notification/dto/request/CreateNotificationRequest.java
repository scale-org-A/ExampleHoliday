package com.abctech.crm.notification.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class CreateNotificationRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    private String message;

    @NotBlank(message = "Type is required")
    private String type; // SYSTEM, ALERT, ASSIGNMENT

    @NotNull(message = "User ID is required")
    private Long userId;
}