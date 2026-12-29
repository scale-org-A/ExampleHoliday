package com.abctech.crm.campaign.controller;

import com.abctech.crm.campaign.dto.request.CreateCampaignRequest;
import com.abctech.crm.campaign.dto.request.UpdateCampaignRequest;
import com.abctech.crm.campaign.dto.response.CampaignResponse;
import com.abctech.crm.campaign.service.CampaignService;
import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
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

import java.util.List;

/**
 * Controller for managing Campaigns.
 */
@Slf4j
@RestController
@RequestMapping("/v1/campaigns")
@RequiredArgsConstructor
@Tag(name = "Campaign Management", description = "CRUD operations for marketing campaigns")
@SecurityRequirement(name = "bearerAuth")
public class CampaignController {

    private final CampaignService campaignService;

    @Operation(summary = "Get all campaigns with search, filter and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<CampaignResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        PageResponse<CampaignResponse> response = campaignService.getAll(search, status, type, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get all active campaigns (for dropdowns)")
    @GetMapping("/active")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<List<CampaignResponse>>> getAllActive() {
        List<CampaignResponse> response = campaignService.getAllActive();
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get campaign by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<CampaignResponse>> getById(@PathVariable Long id) {
        CampaignResponse response = campaignService.getById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Create a new campaign")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<CampaignResponse>> create(
            @Valid @RequestBody CreateCampaignRequest request) {
        CampaignResponse response = campaignService.create(request);
        return ResponseEntity.ok(ApiResponse.created(response));
    }

    @Operation(summary = "Update campaign details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<CampaignResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateCampaignRequest request) {
        CampaignResponse response = campaignService.update(id, request);
        return ResponseEntity.ok(ApiResponse.success("Campaign updated successfully", response));
    }

    @Operation(summary = "Delete a campaign")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        campaignService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Campaign deleted successfully"));
    }
}
