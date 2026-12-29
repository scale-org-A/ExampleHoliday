package com.abctech.crm.activity.controller;

import com.abctech.crm.activity.dto.request.CreateActivityRequest;
import com.abctech.crm.activity.dto.request.UpdateActivityRequest;
import com.abctech.crm.activity.dto.response.ActivityResponse;
import com.abctech.crm.activity.service.ActivityService;
import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/activities")
@RequiredArgsConstructor
@Tag(name = "Activity Management")
@SecurityRequirement(name = "bearerAuth")
public class ActivityController {

    private final ActivityService activityService;

    @Operation(summary = "Get all activities with search, type/status filters and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<ActivityResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long leadId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(activityService.getAll(search, type, status, userId, customerId, leadId, pageable)));
    }

    @Operation(summary = "Get activity by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ActivityResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(activityService.getById(id)));
    }

    @Operation(summary = "Create a new activity log")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ActivityResponse>> create(
            @Valid @RequestBody CreateActivityRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.created(activityService.create(request, user, ip)));
    }

    @Operation(summary = "Update activity log details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ActivityResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateActivityRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success(activityService.update(id, request, user, ip)));
    }

    @Operation(summary = "Soft delete an activity log")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        activityService.delete(id, user, ip);
        return ResponseEntity.ok(ApiResponse.success("Activity log soft deleted successfully"));
    }
}