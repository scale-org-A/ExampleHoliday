package com.abctech.crm.role.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.role.dto.request.CreateRoleRequest;
import com.abctech.crm.role.dto.request.UpdateRoleRequest;
import com.abctech.crm.role.dto.response.RoleResponse;
import org.springframework.data.domain.Pageable;

import java.util.List;

/**
 * Role service interface.
 */
public interface RoleService {

    RoleResponse create(CreateRoleRequest request);

    RoleResponse update(Long id, UpdateRoleRequest request);

    RoleResponse getById(Long id);

    PageResponse<RoleResponse> getAll(Pageable pageable);

    List<RoleResponse> getAllList();

    void delete(Long id);
}
