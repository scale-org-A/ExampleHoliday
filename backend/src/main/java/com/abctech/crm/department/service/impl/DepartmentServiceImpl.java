package com.abctech.crm.department.service.impl;

import com.abctech.crm.department.dto.request.CreateDepartmentRequest;
import com.abctech.crm.department.dto.request.UpdateDepartmentRequest;
import com.abctech.crm.department.dto.response.DepartmentResponse;
import com.abctech.crm.department.entity.Department;
import com.abctech.crm.department.mapper.DepartmentMapper;
import com.abctech.crm.department.repository.DepartmentRepository;
import com.abctech.crm.department.service.DepartmentService;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Department service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final DepartmentMapper departmentMapper;

    @Override
    public DepartmentResponse create(CreateDepartmentRequest request) {
        if (departmentRepository.existsByNameAndIsDeletedFalse(request.getName())) {
            throw new DuplicateResourceException("Department", "name", request.getName());
        }

        Department parent = null;
        if (request.getParentId() != null) {
            parent = departmentRepository.findByIdAndIsDeletedFalse(request.getParentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department", request.getParentId()));
        }

        Department department = Department.builder()
                .name(request.getName())
                .description(request.getDescription())
                .parent(parent)
                .build();

        Department saved = departmentRepository.save(department);
        log.info("Created department: {}", saved.getName());
        return departmentMapper.toResponse(saved);
    }

    @Override
    public DepartmentResponse update(Long id, UpdateDepartmentRequest request) {
        Department department = departmentRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", id));

        if (request.getName() != null
                && !request.getName().equals(department.getName())
                && departmentRepository.existsByNameAndIdNotAndIsDeletedFalse(request.getName(), id)) {
            throw new DuplicateResourceException("Department", "name", request.getName());
        }

        if (request.getName() != null) department.setName(request.getName());
        if (request.getDescription() != null) department.setDescription(request.getDescription());

        if (request.getParentId() != null) {
            // Prevent circular reference
            if (request.getParentId().equals(id)) {
                throw new com.abctech.crm.exception.BusinessException(
                        "Department cannot be its own parent", "DEPT_001");
            }
            Department parent = departmentRepository.findByIdAndIsDeletedFalse(request.getParentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department", request.getParentId()));
            department.setParent(parent);
        }

        Department saved = departmentRepository.save(department);
        log.info("Updated department: {}", saved.getName());
        return departmentMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentResponse getById(Long id) {
        Department department = departmentRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", id));
        return departmentMapper.toResponse(department);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> getAll() {
        return departmentRepository.findAllNotDeleted()
                .stream()
                .map(departmentMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void delete(Long id) {
        Department department = departmentRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", id));
        department.setIsDeleted(true);
        departmentRepository.save(department);
        log.info("Soft-deleted department: {}", department.getName());
    }
}
