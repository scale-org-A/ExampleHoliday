package com.abctech.crm.role.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.permission.entity.Permission;
import com.abctech.crm.permission.repository.PermissionRepository;
import com.abctech.crm.role.dto.request.CreateRoleRequest;
import com.abctech.crm.role.dto.request.UpdateRoleRequest;
import com.abctech.crm.role.dto.response.RoleResponse;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.role.mapper.RoleMapper;
import com.abctech.crm.role.repository.RoleRepository;
import com.abctech.crm.role.service.RoleService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Role service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class RoleServiceImpl implements RoleService {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final RoleMapper roleMapper;

    @Override
    public RoleResponse create(CreateRoleRequest request) {
        if (roleRepository.existsByName(request.getName())) {
            throw new DuplicateResourceException("Role", "name", request.getName());
        }

        Set<Permission> permissions = new HashSet<>();
        if (request.getPermissionIds() != null && !request.getPermissionIds().isEmpty()) {
            permissions = new HashSet<>(permissionRepository.findByIdIn(request.getPermissionIds()));
        }

        Role role = Role.builder()
                .name(request.getName())
                .description(request.getDescription())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .permissions(permissions)
                .build();

        Role saved = roleRepository.save(role);
        log.info("Created role: {}", saved.getName());
        return roleMapper.toResponse(saved);
    }

    @Override
    public RoleResponse update(Long id, UpdateRoleRequest request) {
        Role role = roleRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role", id));

        if (roleRepository.existsByNameAndIdNot(request.getName(), id)) {
            throw new DuplicateResourceException("Role", "name", request.getName());
        }

        role.setName(request.getName());
        role.setDescription(request.getDescription());
        if (request.getIsActive() != null) role.setIsActive(request.getIsActive());

        if (request.getPermissionIds() != null) {
            Set<Permission> permissions = new HashSet<>(permissionRepository.findByIdIn(request.getPermissionIds()));
            role.setPermissions(permissions);
        }

        Role saved = roleRepository.save(role);
        log.info("Updated role: {}", saved.getName());
        return roleMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public RoleResponse getById(Long id) {
        Role role = roleRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role", id));
        return roleMapper.toResponse(role);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<RoleResponse> getAll(Pageable pageable) {
        Page<Role> page = roleRepository.findAllNotDeleted(pageable);
        Page<RoleResponse> responsePage = page.map(roleMapper::toResponse);
        return PageResponse.of(responsePage);
    }

    @Override
    @Transactional(readOnly = true)
    public List<RoleResponse> getAllList() {
        return roleRepository.findAllActive().stream()
                .map(roleMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void delete(Long id) {
        Role role = roleRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Role", id));
        role.setIsDeleted(true);
        roleRepository.save(role);
        log.info("Soft-deleted role: {}", role.getName());
    }
}
