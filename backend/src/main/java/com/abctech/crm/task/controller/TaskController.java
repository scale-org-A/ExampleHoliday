package com.abctech.crm.task.controller;

import com.abctech.crm.common.ApiResponse;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.task.dto.request.CreateTaskRequest;
import com.abctech.crm.task.dto.request.UpdateTaskRequest;
import com.abctech.crm.task.dto.request.UpdateTaskStatusRequest;
import com.abctech.crm.task.dto.response.TaskResponse;
import com.abctech.crm.task.service.TaskService;
import com.abctech.crm.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/tasks")
@RequiredArgsConstructor
@Tag(name = "Task Management")
@SecurityRequirement(name = "bearerAuth")
public class TaskController {

    private final TaskService taskService;

    @Operation(summary = "Get all tasks with search, status/priority filters and pagination")
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<PageResponse<TaskResponse>>> getAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) Long assignedToId,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) Long leadId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {
        Pageable pageable = PaginationUtils.buildPageable(page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(taskService.getAll(search, status, priority, assignedToId, customerId, leadId, pageable)));
    }

    @Operation(summary = "Get task by ID")
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TaskResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(taskService.getById(id)));
    }

    @Operation(summary = "Create a new task")
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TaskResponse>> create(
            @Valid @RequestBody CreateTaskRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.created(taskService.create(request, user, ip)));
    }

    @Operation(summary = "Update task details")
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TaskResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTaskRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success(taskService.update(id, request, user, ip)));
    }

    @Operation(summary = "Soft delete a task")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        taskService.delete(id, user, ip);
        return ResponseEntity.ok(ApiResponse.success("Task soft deleted successfully"));
    }

    @Operation(summary = "Update task status")
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'SALES')")
    public ResponseEntity<ApiResponse<TaskResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTaskStatusRequest request,
            HttpServletRequest servletRequest) {
        String user = SecurityContextHolder.getContext().getAuthentication().getName();
        String ip = servletRequest.getRemoteAddr();
        return ResponseEntity.ok(ApiResponse.success("Task status updated successfully", taskService.updateStatus(id, request.getStatus(), user, ip)));
    }
}