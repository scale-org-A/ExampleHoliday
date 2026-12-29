package com.abctech.crm.task.service.impl;

import com.abctech.crm.audit.service.AuditLogService;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.task.dto.request.CreateTaskRequest;
import com.abctech.crm.task.dto.request.UpdateTaskRequest;
import com.abctech.crm.task.dto.response.TaskResponse;
import com.abctech.crm.task.entity.Task;
import com.abctech.crm.task.mapper.TaskMapper;
import com.abctech.crm.task.repository.TaskRepository;
import com.abctech.crm.task.service.TaskService;
import com.abctech.crm.task.specification.TaskSpecification;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.repository.ContractRepository;
import com.abctech.crm.ticket.entity.Ticket;
import com.abctech.crm.ticket.repository.TicketRepository;
import java.time.LocalDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final ContractRepository contractRepository;
    private final TicketRepository ticketRepository;
    private final TaskMapper taskMapper;
    private final AuditLogService auditLogService;

    @Override
    public TaskResponse create(CreateTaskRequest request, String performedBy, String ipAddress) {
        User assignedTo = null;
        if (request.getAssignedToId() != null) {
            assignedTo = userRepository.findByIdAndIsDeletedFalse(request.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getAssignedToId()));
        }

        Customer customer = null;
        if (request.getCustomerId() != null) {
            customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));
        }

        Lead lead = null;
        if (request.getLeadId() != null) {
            lead = leadRepository.findByIdAndIsDeletedFalse(request.getLeadId())
                    .orElseThrow(() -> new ResourceNotFoundException("Lead", request.getLeadId()));
        }

        Contract contract = null;
        if (request.getContractId() != null) {
            contract = contractRepository.findByIdAndIsDeletedFalse(request.getContractId())
                    .orElseThrow(() -> new ResourceNotFoundException("Contract", request.getContractId()));
        }

        Ticket ticket = null;
        if (request.getTicketId() != null) {
            ticket = ticketRepository.findByIdAndIsDeletedFalse(request.getTicketId())
                    .orElseThrow(() -> new ResourceNotFoundException("Ticket", request.getTicketId()));
        }

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus())
                .priority(request.getPriority())
                .dueDate(request.getDueDate())
                .assignedTo(assignedTo)
                .customer(customer)
                .lead(lead)
                .contract(contract)
                .ticket(ticket)
                .build();

        Task saved = taskRepository.save(task);
        log.info("Created task: {}", saved.getTitle());

        auditLogService.log("CREATE_TASK", "Task", saved.getId(), null, saved.getTitle(), performedBy, ipAddress);

        return taskMapper.toResponse(saved);
    }

    @Override
    public TaskResponse update(Long id, UpdateTaskRequest request, String performedBy, String ipAddress) {
        Task task = taskRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));

        User assignedTo = null;
        if (request.getAssignedToId() != null) {
            assignedTo = userRepository.findByIdAndIsDeletedFalse(request.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getAssignedToId()));
        }

        Customer customer = null;
        if (request.getCustomerId() != null) {
            customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));
        }

        Lead lead = null;
        if (request.getLeadId() != null) {
            lead = leadRepository.findByIdAndIsDeletedFalse(request.getLeadId())
                    .orElseThrow(() -> new ResourceNotFoundException("Lead", request.getLeadId()));
        }

        Contract contract = null;
        if (request.getContractId() != null) {
            contract = contractRepository.findByIdAndIsDeletedFalse(request.getContractId())
                    .orElseThrow(() -> new ResourceNotFoundException("Contract", request.getContractId()));
        }

        Ticket ticket = null;
        if (request.getTicketId() != null) {
            ticket = ticketRepository.findByIdAndIsDeletedFalse(request.getTicketId())
                    .orElseThrow(() -> new ResourceNotFoundException("Ticket", request.getTicketId()));
        }

        String oldVal = task.getTitle() + " (" + task.getStatus() + ")";

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        task.setPriority(request.getPriority());
        task.setDueDate(request.getDueDate());
        task.setAssignedTo(assignedTo);
        task.setCustomer(customer);
        task.setLead(lead);
        task.setContract(contract);
        task.setTicket(ticket);

        if ("COMPLETED".equals(request.getStatus())) {
            task.setCompletedAt(LocalDateTime.now());
        } else {
            task.setCompletedAt(null);
        }

        Task saved = taskRepository.save(task);
        log.info("Updated task: {}", saved.getTitle());

        auditLogService.log("UPDATE_TASK", "Task", saved.getId(), oldVal, saved.getTitle() + " (" + saved.getStatus() + ")", performedBy, ipAddress);

        return taskMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskResponse getById(Long id) {
        Task task = taskRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));
        return taskMapper.toResponse(task);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<TaskResponse> getAll(String search, String status, String priority, Long assignedToId, Long customerId, Long leadId, Pageable pageable) {
        Specification<Task> spec = Specification.where(TaskSpecification.notDeleted())
                .and(TaskSpecification.search(search))
                .and(TaskSpecification.hasStatus(status))
                .and(TaskSpecification.hasPriority(priority))
                .and(TaskSpecification.hasAssignedTo(assignedToId))
                .and(TaskSpecification.hasCustomer(customerId))
                .and(TaskSpecification.hasLead(leadId));

        Page<Task> page = taskRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(taskMapper::toResponse));
    }

    @Override
    public void delete(Long id, String performedBy, String ipAddress) {
        Task task = taskRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));
        task.setIsDeleted(true);
        taskRepository.save(task);
        log.info("Soft-deleted task: {}", task.getTitle());

        auditLogService.log("DELETE_TASK", "Task", task.getId(), task.getTitle(), "isDeleted=true", performedBy, ipAddress);
    }

    @Override
    public TaskResponse updateStatus(Long id, String status, String performedBy, String ipAddress) {
        Task task = taskRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));

        String oldVal = "Status: " + task.getStatus();
        task.setStatus(status);
        if ("COMPLETED".equals(status)) {
            task.setCompletedAt(LocalDateTime.now());
        } else {
            task.setCompletedAt(null);
        }

        Task saved = taskRepository.save(task);
        log.info("Updated status of task: {} to {}", saved.getTitle(), status);

        auditLogService.log("UPDATE_TASK_STATUS", "Task", saved.getId(), oldVal, "Status: " + status, performedBy, ipAddress);

        return taskMapper.toResponse(saved);
    }
}