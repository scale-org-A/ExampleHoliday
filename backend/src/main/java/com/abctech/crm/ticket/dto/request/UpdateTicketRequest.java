package com.abctech.crm.ticket.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

/**
 * Request to update a Ticket.
 */
@Data
public class UpdateTicketRequest {

    private Long contactId;

    private Long assignedToId;

    @Size(max = 150)
    private String title;

    private String description;

    @Size(max = 50)
    private String status;

    @Size(max = 20)
    private String priority;
}
