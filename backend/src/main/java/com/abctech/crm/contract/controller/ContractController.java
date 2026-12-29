package com.abctech.crm.contract.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.contract.dto.request.CreateContractRequest;
import com.abctech.crm.contract.dto.request.RenewContractRequest;
import com.abctech.crm.contract.dto.request.UpdateContractRequest;
import com.abctech.crm.contract.dto.response.ContractResponse;
import com.abctech.crm.contract.service.ContractService;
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
@RequestMapping("/v1/contracts")
@RequiredArgsConstructor
@Tag(name = "Contract Management")
@SecurityRequirement(name = "bearerAuth")
public class ContractController {

    private final ContractService contractService;

    @Operation(summary = "Get all contracts with search, status filters and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<ContractResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long quotationId,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(contractService.getAll(search, status, customerId, quotationId, ownerId, pageable)));
    }

    @Operation(summary = "Get contract by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContractResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(contractService.getById(id)));
    }

    @Operation(summary = "Create a new contract")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContractResponse>> create(
            @Valid @RequestBody CreateContractRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.created(contractService.create(request, user, ip)));
    }

    @Operation(summary = "Update contract details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContractResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateContractRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success(contractService.update(id, request, user, ip)));
    }

    @Operation(summary = "Soft delete a contract")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        contractService.delete(id, user, ip);
        return ResponseEntity.ok(ApiResponse.success("Contract soft deleted successfully"));
    }

    @Operation(summary = "Renew an existing contract")
    @PutMapping("/{id}/renew")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContractResponse>> renew(
            @PathVariable Long id,
            @Valid @RequestBody RenewContractRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success("Contract renewed successfully", contractService.renewContract(id, request, user, ip)));
    }

    @Operation(summary = "Cancel a contract")
    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContractResponse>> cancel(
            @PathVariable Long id,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success("Contract cancelled successfully", contractService.cancelContract(id, user, ip)));
    }
}