package com.abctech.crm.user.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.constant.MessageConstants;
import com.abctech.crm.exception.BusinessException;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.role.repository.RoleRepository;
import com.abctech.crm.user.dto.request.ChangePasswordRequest;
import com.abctech.crm.user.dto.request.CreateUserRequest;
import com.abctech.crm.user.dto.request.UpdateProfileRequest;
import com.abctech.crm.user.dto.request.UpdateUserRequest;
import com.abctech.crm.user.dto.response.UserResponse;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.mapper.UserMapper;
import com.abctech.crm.user.repository.UserRepository;
import com.abctech.crm.user.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.abctech.crm.department.entity.Department;
import com.abctech.crm.department.repository.DepartmentRepository;
import java.util.HashSet;
import java.util.Set;

/**
 * User service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserResponse create(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("User", "email", request.getEmail());
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("User", "username", request.getUsername());
        }

        Set<Role> roles = new HashSet<>();
        if (request.getRoleIds() != null && !request.getRoleIds().isEmpty()) {
            request.getRoleIds().forEach(roleId ->
                    roleRepository.findByIdAndIsDeletedFalse(roleId)
                            .ifPresent(roles::add)
            );
        }
        if (roles.isEmpty()) {
            roleRepository.findByName("SALES").ifPresent(roles::add);
        }

        Department department = null;
        if (request.getDepartmentId() != null) {
            department = departmentRepository.findByIdAndIsDeletedFalse(request.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department", request.getDepartmentId()));
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .avatar(request.getAvatar())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .roles(roles)
                .department(department)
                .build();

        User saved = userRepository.save(user);
        log.info("Created user: {} ({})", saved.getUsername(), saved.getEmail());
        return userMapper.toResponse(saved);
    }

    @Override
    public UserResponse update(Long id, UpdateUserRequest request) {
        User user = userRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));

        if (request.getEmail() != null
                && !request.getEmail().equals(user.getEmail())
                && userRepository.existsByEmailAndIdNot(request.getEmail(), id)) {
            throw new DuplicateResourceException("User", "email", request.getEmail());
        }

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        if (request.getEmail() != null) user.setEmail(request.getEmail());
        if (request.getPhone() != null) user.setPhone(request.getPhone());
        if (request.getAvatar() != null) user.setAvatar(request.getAvatar());
        if (request.getIsActive() != null) user.setIsActive(request.getIsActive());

        if (request.getRoleIds() != null) {
            Set<Role> roles = new HashSet<>();
            request.getRoleIds().forEach(roleId ->
                    roleRepository.findByIdAndIsDeletedFalse(roleId).ifPresent(roles::add)
            );
            user.setRoles(roles);
        }

        if (request.getDepartmentId() != null) {
            Department department = departmentRepository.findByIdAndIsDeletedFalse(request.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department", request.getDepartmentId()));
            user.setDepartment(department);
        }

        User saved = userRepository.save(user);
        log.info("Updated user: {}", saved.getUsername());
        return userMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getById(Long id) {
        User user = userRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
        return userMapper.toResponse(user);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<UserResponse> getAll(Pageable pageable) {
        Page<User> page = userRepository.findAllNotDeleted(pageable);
        Page<UserResponse> responsePage = page.map(userMapper::toResponse);
        return PageResponse.of(responsePage);
    }

    @Override
    public void delete(Long id) {
        User user = userRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
        user.setIsDeleted(true);
        user.setIsActive(false);
        userRepository.save(user);
        log.info("Soft-deleted user: {}", user.getUsername());
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getProfile(String username) {
        User user = userRepository.findByEmailOrUsernameAndNotDeleted(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        return userMapper.toResponse(user);
    }

    @Override
    public UserResponse updateProfile(String username, UpdateProfileRequest request) {
        User user = userRepository.findByEmailOrUsernameAndNotDeleted(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        if (request.getPhone() != null) user.setPhone(request.getPhone());
        if (request.getAvatar() != null) user.setAvatar(request.getAvatar());

        User saved = userRepository.save(user);
        log.info("Updated profile for user: {}", saved.getUsername());
        return userMapper.toResponse(saved);
    }

    @Override
    public void changePassword(String username, ChangePasswordRequest request) {
        User user = userRepository.findByEmailOrUsernameAndNotDeleted(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new BusinessException("Current password is incorrect", "E3004");
        }

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new BusinessException("New password and confirm password do not match", "E3005");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        log.info("Password changed for user: {}", user.getUsername());
    }
}
