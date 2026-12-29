package com.abctech.crm.ticket.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.ticket.dto.request.CreateTicketRequest;
import com.abctech.crm.ticket.dto.request.UpdateTicketRequest;
import com.abctech.crm.ticket.dto.response.TicketResponse;
import com.abctech.crm.ticket.service.TicketService;
import com.abctech.crm.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Controller for managing customer support tickets.
 */
@Slf4j
@RestController
@RequestMapping("/v1/tickets")
@RequiredArgsConstructor
@Tag(name = "Ticket Management", description = "CRUD operations for customer support tickets")
@SecurityRequirement(name = "bearerAuth")
public class TicketController {

    private final TicketService ticketService;

    @Operation(summary = "Get all tickets with search, status, priority filtering, and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<TicketResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        PageResponse<TicketResponse> response = ticketService.getAll(search, status, priority, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get tickets by customer ID")
    @GetMapping("/customer/{customerId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<TicketResponse>>> getByCustomerId(
            @PathVariable Long customerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        PageResponse<TicketResponse> response = ticketService.getByCustomerId(customerId, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get ticket by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TicketResponse>> getById(@PathVariable Long id) {
        TicketResponse response = ticketService.getById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Create a new ticket")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TicketResponse>> create(
            @Valid @RequestBody CreateTicketRequest request) {
        TicketResponse response = ticketService.create(request);
        return ResponseEntity.ok(ApiResponse.created(response));
    }

    @Operation(summary = "Update ticket details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TicketResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTicketRequest request) {
        TicketResponse response = ticketService.update(id, request);
        return ResponseEntity.ok(ApiResponse.success("Ticket updated successfully", response));
    }

    @Operation(summary = "Delete a ticket")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        ticketService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Ticket deleted successfully"));
    }
}
