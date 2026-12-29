package com.abctech.crm.quotation.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.quotation.dto.request.CreateQuotationRequest;
import com.abctech.crm.quotation.dto.request.UpdateQuotationRequest;
import com.abctech.crm.quotation.dto.response.QuotationResponse;
import com.abctech.crm.quotation.service.QuotationService;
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
@RequestMapping("/v1/quotations")
@RequiredArgsConstructor
@Tag(name = "Quotation Management")
@SecurityRequirement(name = "bearerAuth")
public class QuotationController {

    private final QuotationService quotationService;

    @Operation(summary = "Get all quotations with search, filters and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<QuotationResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long opportunityId,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(quotationService.getAll(search, status, customerId, opportunityId, ownerId, pageable)));
    }

    @Operation(summary = "Get quotation by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<QuotationResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(quotationService.getById(id)));
    }

    @Operation(summary = "Create a new quotation")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<QuotationResponse>> create(
            @Valid @RequestBody CreateQuotationRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.created(quotationService.create(request, user, ip)));
    }

    @Operation(summary = "Update quotation details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<QuotationResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateQuotationRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success(quotationService.update(id, request, user, ip)));
    }

    @Operation(summary = "Soft delete a quotation")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        quotationService.delete(id, user, ip);
        return ResponseEntity.ok(ApiResponse.success("Quotation soft deleted successfully"));
    }
}