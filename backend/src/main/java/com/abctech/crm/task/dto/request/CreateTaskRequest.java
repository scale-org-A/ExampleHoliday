package com.abctech.crm.task.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class CreateTaskRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    private String description;

    @NotBlank(message = "Status is required")
    @Size(max = 50)
    private String status; // PENDING, IN_PROGRESS, COMPLETED, DEFERRED

    @NotBlank(message = "Priority is required")
    @Size(max = 20)
    private String priority; // LOW, MEDIUM, HIGH, URGENT

    private LocalDateTime dueDate;

    private Long assignedToId;
    private Long customerId;
    private Long leadId;
    private Long contractId;
    private Long ticketId;
}