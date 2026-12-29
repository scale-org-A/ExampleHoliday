package com.abctech.crm.user.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.user.dto.request.ChangePasswordRequest;
import com.abctech.crm.user.dto.request.CreateUserRequest;
import com.abctech.crm.user.dto.request.UpdateProfileRequest;
import com.abctech.crm.user.dto.request.UpdateUserRequest;
import com.abctech.crm.user.dto.response.UserResponse;
import org.springframework.data.domain.Pageable;

/**
 * User service interface.
 */
public interface UserService {

    UserResponse create(CreateUserRequest request);

    UserResponse update(Long id, UpdateUserRequest request);

    UserResponse getById(Long id);

    PageResponse<UserResponse> getAll(Pageable pageable);

    void delete(Long id);

    // Profile endpoints (current user)
    UserResponse getProfile(String username);

    UserResponse updateProfile(String username, UpdateProfileRequest request);

    void changePassword(String username, ChangePasswordRequest request);
}
