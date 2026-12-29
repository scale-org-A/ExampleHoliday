package com.abctech.crm.opportunity.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.opportunity.dto.request.CreateOpportunityRequest;
import com.abctech.crm.opportunity.dto.request.UpdateOpportunityRequest;
import com.abctech.crm.opportunity.dto.response.OpportunityResponse;
import com.abctech.crm.opportunity.entity.Opportunity;
import com.abctech.crm.opportunity.mapper.OpportunityMapper;
import com.abctech.crm.opportunity.repository.OpportunityRepository;
import com.abctech.crm.opportunity.service.OpportunityService;
import com.abctech.crm.opportunity.specification.OpportunitySpecification;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Opportunity service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class OpportunityServiceImpl implements OpportunityService {

    private final OpportunityRepository opportunityRepository;
    private final CustomerRepository customerRepository;
    private final LeadRepository leadRepository;
    private final UserRepository userRepository;
    private final OpportunityMapper opportunityMapper;

    /**
     * BR-006: Stage → Probability auto-mapping per SRS.
     */
    private static final java.util.Map<String, Integer> STAGE_PROBABILITY = java.util.Map.of(
            "QUALIFICATION", 20,
            "PROPOSAL",      50,
            "NEGOTIATION",   80,
            "CLOSED_WON",    100,
            "CLOSED_LOST",   0
    );


    @Override
    public OpportunityResponse create(CreateOpportunityRequest request) {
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

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        Opportunity opportunity = Opportunity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .amount(request.getAmount())
                .stage(request.getStage())
                .probability(request.getProbability())
                .closeDate(request.getCloseDate())
                .status(request.getStatus() != null ? request.getStatus() : "OPEN")
                .customer(customer)
                .lead(lead)
                .owner(owner)
                .build();

        Opportunity saved = opportunityRepository.save(opportunity);
        log.info("Created opportunity: {}", saved.getName());
        return opportunityMapper.toResponse(saved);
    }

    @Override
    public OpportunityResponse update(Long id, UpdateOpportunityRequest request) {
        Opportunity opportunity = opportunityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity", id));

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

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        opportunity.setName(request.getName());
        opportunity.setDescription(request.getDescription());
        opportunity.setAmount(request.getAmount());
        opportunity.setStage(request.getStage());
        opportunity.setProbability(request.getProbability());
        opportunity.setCloseDate(request.getCloseDate());
        if (request.getStatus() != null) opportunity.setStatus(request.getStatus());
        opportunity.setCustomer(customer);
        opportunity.setLead(lead);
        opportunity.setOwner(owner);

        Opportunity saved = opportunityRepository.save(opportunity);
        log.info("Updated opportunity: {}", saved.getName());
        return opportunityMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public OpportunityResponse getById(Long id) {
        Opportunity opportunity = opportunityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity", id));
        return opportunityMapper.toResponse(opportunity);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<OpportunityResponse> getAll(String search, String stage, String status, Long customerId, Long leadId, Long ownerId, Pageable pageable) {
        Specification<Opportunity> spec = Specification.where(OpportunitySpecification.notDeleted())
                .and(OpportunitySpecification.search(search))
                .and(OpportunitySpecification.hasStage(stage))
                .and(OpportunitySpecification.hasStatus(status))
                .and(OpportunitySpecification.hasCustomer(customerId))
                .and(OpportunitySpecification.hasLead(leadId))
                .and(OpportunitySpecification.hasOwner(ownerId));

        Page<Opportunity> page = opportunityRepository.findAll(spec, pageable);
        Page<OpportunityResponse> responsePage = page.map(opportunityMapper::toResponse);
        return PageResponse.of(responsePage);
    }

    @Override
    public void delete(Long id) {
        Opportunity opportunity = opportunityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity", id));
        opportunity.setIsDeleted(true);
        opportunityRepository.save(opportunity);
        log.info("Soft-deleted opportunity: {}", opportunity.getName());
    }

    @Override
    public OpportunityResponse updateStage(Long id, String newStage, String currentUserRole) {
        Opportunity opportunity = opportunityRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity", id));

        // BR-007: CLOSED_WON cannot be changed unless Manager/Admin
        if ("CLOSED_WON".equals(opportunity.getStage())
                && currentUserRole != null
                && !currentUserRole.contains("MANAGER")
                && !currentUserRole.contains("ADMIN")) {
            throw new com.abctech.crm.exception.BusinessException(
                    "Thương vụ đã chốt thành công (CLOSED_WON) không thể thay đổi giai đoạn. Cần quyền Trưởng phòng để chỉnh sửa.",
                    "ERR_OPP_LOCKED");
        }

        // BR-006: auto-set probability based on stage
        Integer probability = STAGE_PROBABILITY.getOrDefault(newStage, opportunity.getProbability());
        opportunity.setStage(newStage);
        opportunity.setProbability(probability);

        // Keep status in sync
        if ("CLOSED_WON".equals(newStage)) {
            opportunity.setStatus("CLOSED_WON");
        } else if ("CLOSED_LOST".equals(newStage)) {
            opportunity.setStatus("CLOSED_LOST");
        } else {
            opportunity.setStatus("OPEN");
        }

        Opportunity saved = opportunityRepository.save(opportunity);
        log.info("Updated opportunity stage: {} -> {} (probability: {}%)", opportunity.getName(), newStage, probability);
        return opportunityMapper.toResponse(saved);
    }
}

