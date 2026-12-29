package com.abctech.crm.task.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.task.dto.request.CreateTaskRequest;
import com.abctech.crm.task.dto.request.UpdateTaskRequest;
import com.abctech.crm.task.dto.response.TaskResponse;
import org.springframework.data.domain.Pageable;

public interface TaskService {
    TaskResponse create(CreateTaskRequest request, String performedBy, String ipAddress);
    TaskResponse update(Long id, UpdateTaskRequest request, String performedBy, String ipAddress);
    TaskResponse getById(Long id);
    PageResponse<TaskResponse> getAll(String search, String status, String priority, Long assignedToId, Long customerId, Long leadId, Pageable pageable);
    void delete(Long id, String performedBy, String ipAddress);
    TaskResponse updateStatus(Long id, String status, String performedBy, String ipAddress);
}