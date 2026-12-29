package com.abctech.crm.ticket.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.ticket.dto.request.CreateTicketRequest;
import com.abctech.crm.ticket.dto.request.UpdateTicketRequest;
import com.abctech.crm.ticket.dto.response.TicketResponse;
import org.springframework.data.domain.Pageable;

/**
 * Service interface for Ticket operations.
 */
public interface TicketService {

    TicketResponse create(CreateTicketRequest request);

    TicketResponse update(Long id, UpdateTicketRequest request);

    TicketResponse getById(Long id);

    PageResponse<TicketResponse> getByCustomerId(Long customerId, Pageable pageable);

    PageResponse<TicketResponse> getAll(String search, String status, String priority, Pageable pageable);

    void delete(Long id);
}
