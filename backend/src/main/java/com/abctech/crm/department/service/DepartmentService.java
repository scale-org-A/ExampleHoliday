package com.abctech.crm.department.service;

import com.abctech.crm.department.dto.request.CreateDepartmentRequest;
import com.abctech.crm.department.dto.request.UpdateDepartmentRequest;
import com.abctech.crm.department.dto.response.DepartmentResponse;

import java.util.List;

/**
 * Department service interface.
 */
public interface DepartmentService {

    DepartmentResponse create(CreateDepartmentRequest request);

    DepartmentResponse update(Long id, UpdateDepartmentRequest request);

    DepartmentResponse getById(Long id);

    List<DepartmentResponse> getAll();

    void delete(Long id);
}
