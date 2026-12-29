package com.abctech.crm.opportunity.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.opportunity.dto.request.CreateOpportunityRequest;
import com.abctech.crm.opportunity.dto.request.UpdateOpportunityRequest;
import com.abctech.crm.opportunity.dto.response.OpportunityResponse;
import com.abctech.crm.opportunity.service.OpportunityService;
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
 * Controller for managing Opportunities.
 */
@Slf4j
@RestController
@RequestMapping("/v1/opportunities")
@RequiredArgsConstructor
@Tag(name = "Opportunity Management", description = "Opportunity CRUD operations")
@SecurityRequirement(name = "bearerAuth")
public class OpportunityController {

    private final OpportunityService opportunityService;

    @Operation(summary = "Get all opportunities with dynamic search, stage/status filters, and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<OpportunityResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String stage,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long leadId,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        PageResponse<OpportunityResponse> response = opportunityService.getAll(search, stage, status, customerId, leadId, ownerId, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get opportunity by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<OpportunityResponse>> getById(@PathVariable Long id) {
        OpportunityResponse response = opportunityService.getById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Create a new opportunity")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<OpportunityResponse>> create(@Valid @RequestBody CreateOpportunityRequest request) {
        OpportunityResponse response = opportunityService.create(request);
        return ResponseEntity.ok(ApiResponse.created(response));
    }

    @Operation(summary = "Update opportunity details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<OpportunityResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateOpportunityRequest request) {
        OpportunityResponse response = opportunityService.update(id, request);
        return ResponseEntity.ok(ApiResponse.success("Opportunity updated successfully", response));
    }

    @Operation(summary = "Soft delete an opportunity")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        opportunityService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Opportunity deleted successfully"));
    }

    /**
     * SRS: PATCH /api/v1/opportunities/{id}/stage
     * BR-006: Auto-sets probability based on stage.
     * BR-007: CLOSED_WON locked unless Manager/Admin.
     */
    @Operation(summary = "Update opportunity stage (auto-calculates probability per BR-006)")
    @PatchMapping("/{id}/stage")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<OpportunityResponse>> updateStage(
            @PathVariable Long id,
            @RequestBody java.util.Map<String, String> body,
            org.springframework.security.core.Authentication authentication) {
        String stage = body.get("stage");
        if (stage == null || stage.isBlank()) {
            throw new com.abctech.crm.exception.BusinessException("stage field is required", "ERR_VAL_001");
        }
        String currentUserRole = authentication.getAuthorities().stream()
                .map(a -> a.getAuthority())
                .collect(java.util.stream.Collectors.joining(","));
        OpportunityResponse response = opportunityService.updateStage(id, stage, currentUserRole);
        return ResponseEntity.ok(ApiResponse.success("Stage updated successfully", response));
    }
}

