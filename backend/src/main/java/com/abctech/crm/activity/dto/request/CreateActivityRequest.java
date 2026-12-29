package com.abctech.crm.activity.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class CreateActivityRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    private String description;

    @NotBlank(message = "Type is required")
    @Size(max = 50)
    private String type; // CALL, MEETING, EMAIL, NOTE, TASK

    @Size(max = 50)
    private String status;

    private LocalDateTime dueDate;
    private LocalDateTime completedAt;

    private Long userId;
    private Long customerId;
    private Long leadId;
}