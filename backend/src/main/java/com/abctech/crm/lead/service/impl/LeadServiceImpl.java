package com.abctech.crm.lead.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.constant.ErrorCode;
import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.mapper.CustomerMapper;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.BusinessException;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.lead.dto.request.ConvertLeadRequest;
import com.abctech.crm.lead.dto.request.CreateLeadRequest;
import com.abctech.crm.lead.dto.request.UpdateLeadRequest;
import com.abctech.crm.lead.dto.response.LeadResponse;
import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.lead.mapper.LeadMapper;
import com.abctech.crm.lead.repository.LeadRepository;
import com.abctech.crm.lead.service.LeadService;
import com.abctech.crm.campaign.entity.Campaign;
import com.abctech.crm.campaign.repository.CampaignRepository;
import com.abctech.crm.lead.specification.LeadSpecification;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Lead service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;
    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;
    private final CampaignRepository campaignRepository;
    private final LeadMapper leadMapper;
    private final CustomerMapper customerMapper;

    @Override
    public LeadResponse create(CreateLeadRequest request) {
        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            if (leadRepository.existsByEmailAndIsDeletedFalse(request.getEmail())) {
                throw new DuplicateResourceException("Lead", "email", request.getEmail());
            }
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        Campaign campaign = null;
        if (request.getCampaignId() != null) {
            campaign = campaignRepository.findByIdAndIsDeletedFalse(request.getCampaignId())
                    .orElseThrow(() -> new ResourceNotFoundException("Campaign", request.getCampaignId()));
        }

        Lead lead = Lead.builder()
                .title(request.getTitle())
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .company(request.getCompany())
                .status(request.getStatus())
                .source(request.getSource())
                .isConverted(false)
                .owner(owner)
                .campaign(campaign)
                .build();

        Lead saved = leadRepository.save(lead);
        log.info("Created lead: {}", saved.getTitle());
        return leadMapper.toResponse(saved);
    }

    @Override
    public LeadResponse update(Long id, UpdateLeadRequest request) {
        Lead lead = leadRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead", id));

        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            if (!request.getEmail().equals(lead.getEmail())
                    && leadRepository.existsByEmailAndIdNotAndIsDeletedFalse(request.getEmail(), id)) {
                throw new DuplicateResourceException("Lead", "email", request.getEmail());
            }
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        if (request.getCampaignId() != null) {
            Campaign campaign = campaignRepository.findByIdAndIsDeletedFalse(request.getCampaignId())
                    .orElseThrow(() -> new ResourceNotFoundException("Campaign", request.getCampaignId()));
            lead.setCampaign(campaign);
        }

        lead.setTitle(request.getTitle());
        lead.setFirstName(request.getFirstName());
        lead.setLastName(request.getLastName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());
        lead.setCompany(request.getCompany());
        lead.setStatus(request.getStatus());
        lead.setSource(request.getSource());
        lead.setOwner(owner);

        Lead saved = leadRepository.save(lead);
        log.info("Updated lead: {}", saved.getTitle());
        return leadMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public LeadResponse getById(Long id) {
        Lead lead = leadRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead", id));
        return leadMapper.toResponse(lead);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<LeadResponse> getAll(String search, String status, String source, Boolean isConverted, Long ownerId, Pageable pageable) {
        Specification<Lead> spec = Specification.where(LeadSpecification.notDeleted())
                .and(LeadSpecification.search(search))
                .and(LeadSpecification.hasStatus(status))
                .and(LeadSpecification.hasSource(source))
                .and(LeadSpecification.isConverted(isConverted))
                .and(LeadSpecification.hasOwner(ownerId));

        Page<Lead> page = leadRepository.findAll(spec, pageable);
        Page<LeadResponse> responsePage = page.map(leadMapper::toResponse);
        return PageResponse.of(responsePage);
    }

    @Override
    public void delete(Long id) {
        Lead lead = leadRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead", id));
        lead.setIsDeleted(true);
        leadRepository.save(lead);
        log.info("Soft-deleted lead: {}", lead.getTitle());
    }

    @Override
    public CustomerResponse convertToCustomer(Long id, ConvertLeadRequest request) {
        Lead lead = leadRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead", id));

        if (Boolean.TRUE.equals(lead.getIsConverted())) {
            throw new BusinessException("Lead has already been converted to a customer", ErrorCode.LEAD_ALREADY_CONVERTED, HttpStatus.BAD_REQUEST);
        }

        // BR-004: Only QUALIFIED leads can be converted (SRS ERR_LEAD_001)
        if (!"QUALIFIED".equalsIgnoreCase(lead.getStatus())) {
            throw new BusinessException(
                    "Chỉ có thể chuyển đổi Lead có trạng thái Đạt yêu cầu (QUALIFIED). Trạng thái hiện tại: " + lead.getStatus(),
                    "ERR_LEAD_001",
                    HttpStatus.BAD_REQUEST);
        }

        // Determine customer owner
        User owner = lead.getOwner();
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        // Check if customer email already exists
        if (lead.getEmail() != null && !lead.getEmail().isBlank()) {
            if (customerRepository.existsByEmailAndIsDeletedFalse(lead.getEmail())) {
                throw new DuplicateResourceException("Customer", "email", lead.getEmail());
            }
        }

        // Build Customer name from lead details
        String customerName = lead.getFullName();
        if (customerName == null || customerName.trim().isEmpty()) {
            customerName = lead.getTitle();
        }

        Customer customer = Customer.builder()
                .name(customerName)
                .email(lead.getEmail())
                .phone(lead.getPhone())
                .company(lead.getCompany())
                .address("") // No address on lead initially
                .status(request.getCustomerStatus())
                .source(lead.getSource())
                .owner(owner)
                .build();

        Customer savedCustomer = customerRepository.save(customer);

        // Mark Lead as converted
        lead.setIsConverted(true);
        lead.setStatus("CONVERTED");
        leadRepository.save(lead);

        log.info("Successfully converted lead {} to customer {}", lead.getTitle(), savedCustomer.getName());
        return customerMapper.toResponse(savedCustomer);
    }
}
