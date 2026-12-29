package com.abctech.crm.user.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.user.dto.request.ChangePasswordRequest;
import com.abctech.crm.user.dto.request.UpdateProfileRequest;
import com.abctech.crm.user.dto.response.UserResponse;
import com.abctech.crm.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

/**
 * Controller for user self-profile management.
 */
@Slf4j
@RestController
@RequestMapping("/v1/profile")
@RequiredArgsConstructor
@Tag(name = "Profile Management", description = "Endpoints for logged-in user to manage their own profile")
@SecurityRequirement(name = "bearerAuth")
public class ProfileController {

    private final UserService userService;

    @Operation(summary = "Get current user profile info")
    @GetMapping
    public ResponseEntity<ApiResponse<UserResponse>> getProfile() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        UserResponse response = userService.getProfile(username);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Update current user profile info")
    @PutMapping
    public ResponseEntity<ApiResponse<UserResponse>> updateProfile(@Valid @RequestBody UpdateProfileRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        UserResponse response = userService.updateProfile(username, request);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", response));
    }

    @Operation(summary = "Change password for logged-in user")
    @PutMapping("/change-password")
    public ResponseEntity<ApiResponse<Void>> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        userService.changePassword(username, request);
        return ResponseEntity.ok(ApiResponse.success("Password changed successfully"));
    }
}
