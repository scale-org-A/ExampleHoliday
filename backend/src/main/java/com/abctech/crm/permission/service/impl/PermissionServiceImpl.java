package com.abctech.crm.permission.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.constant.ErrorCode;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.permission.dto.request.CreatePermissionRequest;
import com.abctech.crm.permission.dto.request.UpdatePermissionRequest;
import com.abctech.crm.permission.dto.response.PermissionResponse;
import com.abctech.crm.permission.entity.Permission;
import com.abctech.crm.permission.mapper.PermissionMapper;
import com.abctech.crm.permission.repository.PermissionRepository;
import com.abctech.crm.permission.service.PermissionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Permission service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class PermissionServiceImpl implements PermissionService {

    private final PermissionRepository permissionRepository;
    private final PermissionMapper permissionMapper;

    @Override
    public PermissionResponse create(CreatePermissionRequest request) {
        if (permissionRepository.existsByName(request.getName())) {
            throw new DuplicateResourceException("Permission", "name", request.getName());
        }

        Permission permission = Permission.builder()
                .name(request.getName())
                .description(request.getDescription())
                .resource(request.getResource())
                .action(request.getAction())
                .build();

        Permission saved = permissionRepository.save(permission);
        log.info("Created permission: {}", saved.getName());
        return permissionMapper.toResponse(saved);
    }

    @Override
    public PermissionResponse update(Long id, UpdatePermissionRequest request) {
        Permission permission = permissionRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Permission", id));

        if (permissionRepository.existsByNameAndIdNot(request.getName(), id)) {
            throw new DuplicateResourceException("Permission", "name", request.getName());
        }

        permission.setName(request.getName());
        permission.setDescription(request.getDescription());
        permission.setResource(request.getResource());
        permission.setAction(request.getAction());

        Permission saved = permissionRepository.save(permission);
        log.info("Updated permission: {}", saved.getName());
        return permissionMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PermissionResponse getById(Long id) {
        Permission permission = permissionRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Permission", id));
        return permissionMapper.toResponse(permission);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<PermissionResponse> getAll(Pageable pageable) {
        Page<Permission> page = permissionRepository.findAllNotDeleted(pageable);
        Page<PermissionResponse> responsePage = page.map(permissionMapper::toResponse);
        return PageResponse.of(responsePage);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PermissionResponse> getAllList() {
        return permissionRepository.findAllActive().stream()
                .map(permissionMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void delete(Long id) {
        Permission permission = permissionRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Permission", id));
        permission.setIsDeleted(true);
        permissionRepository.save(permission);
        log.info("Soft-deleted permission: {}", permission.getName());
    }
}
