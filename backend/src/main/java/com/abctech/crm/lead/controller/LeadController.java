package com.abctech.crm.lead.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.lead.dto.request.ConvertLeadRequest;
import com.abctech.crm.lead.dto.request.CreateLeadRequest;
import com.abctech.crm.lead.dto.request.UpdateLeadRequest;
import com.abctech.crm.lead.dto.response.LeadResponse;
import com.abctech.crm.lead.service.LeadService;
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
 * Controller for managing Leads.
 */
@Slf4j
@RestController
@RequestMapping("/v1/leads")
@RequiredArgsConstructor
@Tag(name = "Lead Management", description = "Lead CRUD operations and conversion")
@SecurityRequirement(name = "bearerAuth")
public class LeadController {

    private final LeadService leadService;

    @Operation(summary = "Get all leads with dynamic search, filter, and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<LeadResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String source,
            @RequestParam(required = false) Boolean isConverted,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        PageResponse<LeadResponse> response = leadService.getAll(search, status, source, isConverted, ownerId, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get lead by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<LeadResponse>> getById(@PathVariable Long id) {
        LeadResponse response = leadService.getById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Create a new lead")
    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER', 'SALES', 'MARKETING')")
    public ResponseEntity<ApiResponse<LeadResponse>> create(@Valid @RequestBody CreateLeadRequest request) {
        LeadResponse response = leadService.create(request);
        return ResponseEntity.ok(ApiResponse.created(response));
    }

    @Operation(summary = "Update lead details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<LeadResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateLeadRequest request) {
        LeadResponse response = leadService.update(id, request);
        return ResponseEntity.ok(ApiResponse.success("Lead updated successfully", response));
    }

    @Operation(summary = "Soft delete a lead")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        leadService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Lead deleted successfully"));
    }

    @Operation(summary = "Convert a Lead to a Customer")
    @PostMapping("/{id}/convert")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<CustomerResponse>> convertToCustomer(
            @PathVariable Long id,
            @Valid @RequestBody ConvertLeadRequest request) {
        CustomerResponse response = leadService.convertToCustomer(id, request);
        return ResponseEntity.ok(ApiResponse.success("Lead successfully converted to Customer", response));
    }
}
