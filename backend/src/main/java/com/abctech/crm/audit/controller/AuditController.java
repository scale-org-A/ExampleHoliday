package com.abctech.crm.audit.controller;

import com.abctech.crm.common.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Audit controller.
 * Full implementation to be completed in the audit task.
 */
@Slf4j
@RestController
@RequestMapping("/v1/audits")
@RequiredArgsConstructor
@Tag(name = "Audit Management", description = "Audit CRUD operations")
@SecurityRequirement(name = "bearerAuth")
public class AuditController {

    @GetMapping
    public ResponseEntity<ApiResponse<Object>> getAll() {
        return ResponseEntity.ok(ApiResponse.success("Audit list placeholder"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Object>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Audit detail placeholder"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Object>> create() {
        return ResponseEntity.ok(ApiResponse.success("Create Audit placeholder"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Object>> update(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Update Audit placeholder"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Object>> delete(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Delete Audit placeholder"));
    }
}
