package com.abctech.crm.contact.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.contact.dto.request.CreateContactRequest;
import com.abctech.crm.contact.dto.request.UpdateContactRequest;
import com.abctech.crm.contact.dto.response.ContactResponse;
import com.abctech.crm.contact.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller for managing Contacts (contacts within a Customer).
 */
@Slf4j
@RestController
@RequestMapping("/v1/contacts")
@RequiredArgsConstructor
@Tag(name = "Contact Management", description = "CRUD operations for customer contacts")
@SecurityRequirement(name = "bearerAuth")
public class ContactController {

    private final ContactService contactService;

    @Operation(summary = "Get all contacts for a customer")
    @GetMapping("/customer/{customerId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<List<ContactResponse>>> getByCustomer(@PathVariable Long customerId) {
        List<ContactResponse> response = contactService.getByCustomerId(customerId);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get contact by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContactResponse>> getById(@PathVariable Long id) {
        ContactResponse response = contactService.getById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Create a new contact")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContactResponse>> create(
            @Valid @RequestBody CreateContactRequest request) {
        ContactResponse response = contactService.create(request);
        return ResponseEntity.ok(ApiResponse.created(response));
    }

    @Operation(summary = "Update contact details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<ContactResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateContactRequest request) {
        ContactResponse response = contactService.update(id, request);
        return ResponseEntity.ok(ApiResponse.success("Contact updated successfully", response));
    }

    @Operation(summary = "Delete a contact")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        contactService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Contact deleted successfully"));
    }
}
