package com.abctech.crm.activity.service.impl;

import com.abctech.crm.activity.dto.request.CreateActivityRequest;
import com.abctech.crm.activity.dto.request.UpdateActivityRequest;
import com.abctech.crm.activity.dto.response.ActivityResponse;
import com.abctech.crm.activity.entity.Activity;
import com.abctech.crm.activity.mapper.ActivityMapper;
import com.abctech.crm.activity.repository.ActivityRepository;
import com.abctech.crm.activity.service.ActivityService;
import com.abctech.crm.activity.specification.ActivitySpecification;
import com.abctech.crm.audit.service.AuditLogService;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class ActivityServiceImpl implements ActivityService {

    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final ActivityMapper activityMapper;
    private final AuditLogService auditLogService;

    @Override
    public ActivityResponse create(CreateActivityRequest request, String performedBy, String ipAddress) {
        User user = null;
        if (request.getUserId() != null) {
            user = userRepository.findByIdAndIsDeletedFalse(request.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getUserId()));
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

        Activity activity = Activity.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .type(request.getType())
                .status(request.getStatus())
                .dueDate(request.getDueDate())
                .completedAt(request.getCompletedAt())
                .user(user)
                .customer(customer)
                .lead(lead)
                .build();

        Activity saved = activityRepository.save(activity);
        log.info("Created activity: {}", saved.getTitle());

        auditLogService.log("CREATE_ACTIVITY", "Activity", saved.getId(), null, saved.getTitle(), performedBy, ipAddress);

        return activityMapper.toResponse(saved);
    }

    @Override
    public ActivityResponse update(Long id, UpdateActivityRequest request, String performedBy, String ipAddress) {
        Activity activity = activityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity", id));

        User user = null;
        if (request.getUserId() != null) {
            user = userRepository.findByIdAndIsDeletedFalse(request.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getUserId()));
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

        String oldVal = activity.getTitle();

        activity.setTitle(request.getTitle());
        activity.setDescription(request.getDescription());
        activity.setType(request.getType());
        activity.setStatus(request.getStatus());
        activity.setDueDate(request.getDueDate());
        activity.setCompletedAt(request.getCompletedAt());
        activity.setUser(user);
        activity.setCustomer(customer);
        activity.setLead(lead);

        Activity saved = activityRepository.save(activity);
        log.info("Updated activity: {}", saved.getTitle());

        auditLogService.log("UPDATE_ACTIVITY", "Activity", saved.getId(), oldVal, saved.getTitle(), performedBy, ipAddress);

        return activityMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public ActivityResponse getById(Long id) {
        Activity activity = activityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity", id));
        return activityMapper.toResponse(activity);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<ActivityResponse> getAll(String search, String type, String status, Long userId, Long customerId, Long leadId, Pageable pageable) {
        Specification<Activity> spec = Specification.where(ActivitySpecification.notDeleted())
                .and(ActivitySpecification.search(search))
                .and(ActivitySpecification.hasType(type))
                .and(ActivitySpecification.hasStatus(status))
                .and(ActivitySpecification.hasUser(userId))
                .and(ActivitySpecification.hasCustomer(customerId))
                .and(ActivitySpecification.hasLead(leadId));

        Page<Activity> page = activityRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(activityMapper::toResponse));
    }

    @Override
    public void delete(Long id, String performedBy, String ipAddress) {
        Activity activity = activityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity", id));
        activity.setIsDeleted(true);
        activityRepository.save(activity);
        log.info("Soft-deleted activity: {}", activity.getTitle());

        auditLogService.log("DELETE_ACTIVITY", "Activity", activity.getId(), activity.getTitle(), "isDeleted=true", performedBy, ipAddress);
    }
}