package com.abctech.crm.ticket.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

/**
 * Request to create a support Ticket.
 */
@Data
public class CreateTicketRequest {

    @NotNull(message = "Customer ID is required")
    private Long customerId;

    private Long contactId;

    private Long assignedToId;

    @NotBlank(message = "Ticket number is required")
    @Size(max = 100)
    private String ticketNumber;

    @NotBlank(message = "Title is required")
    @Size(max = 150)
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @Size(max = 50)
    private String status;

    @Size(max = 20)
    private String priority;
}
