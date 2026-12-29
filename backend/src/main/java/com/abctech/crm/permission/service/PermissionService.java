package com.abctech.crm.permission.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.permission.dto.request.CreatePermissionRequest;
import com.abctech.crm.permission.dto.request.UpdatePermissionRequest;
import com.abctech.crm.permission.dto.response.PermissionResponse;
import org.springframework.data.domain.Pageable;

import java.util.List;

/**
 * Permission service interface.
 */
public interface PermissionService {

    PermissionResponse create(CreatePermissionRequest request);

    PermissionResponse update(Long id, UpdatePermissionRequest request);

    PermissionResponse getById(Long id);

    PageResponse<PermissionResponse> getAll(Pageable pageable);

    List<PermissionResponse> getAllList();

    void delete(Long id);
}
