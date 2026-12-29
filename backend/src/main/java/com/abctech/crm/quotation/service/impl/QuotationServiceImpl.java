package com.abctech.crm.quotation.service.impl;

import com.abctech.crm.audit.service.AuditLogService;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.opportunity.entity.Opportunity;
import com.abctech.crm.opportunity.repository.OpportunityRepository;
import com.abctech.crm.quotation.dto.request.CreateQuotationRequest;
import com.abctech.crm.quotation.dto.request.UpdateQuotationRequest;
import com.abctech.crm.quotation.dto.response.QuotationResponse;
import com.abctech.crm.quotation.entity.Quotation;
import com.abctech.crm.quotation.entity.QuotationItem;
import com.abctech.crm.quotation.mapper.QuotationMapper;
import com.abctech.crm.quotation.repository.QuotationRepository;
import com.abctech.crm.quotation.service.QuotationService;
import com.abctech.crm.quotation.specification.QuotationSpecification;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.abctech.crm.quotation.entity.QuotationItem;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class QuotationServiceImpl implements QuotationService {

    private final QuotationRepository quotationRepository;
    private final CustomerRepository customerRepository;
    private final OpportunityRepository opportunityRepository;
    private final UserRepository userRepository;
    private final QuotationMapper quotationMapper;
    private final AuditLogService auditLogService;

    @Override
    public QuotationResponse create(CreateQuotationRequest request, String performedBy, String ipAddress) {
        if (quotationRepository.existsByQuotationNumberAndIsDeletedFalse(request.getQuotationNumber())) {
            throw new DuplicateResourceException("Quotation", "quotationNumber", request.getQuotationNumber());
        }

        Customer customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));

        Opportunity opportunity = null;
        if (request.getOpportunityId() != null) {
            opportunity = opportunityRepository.findByIdAndIsDeletedFalse(request.getOpportunityId())
                    .orElseThrow(() -> new ResourceNotFoundException("Opportunity", request.getOpportunityId()));
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        Quotation quotation = Quotation.builder()
                .quotationNumber(request.getQuotationNumber())
                .title(request.getTitle())
                .status(request.getStatus())
                .totalAmount(request.getTotalAmount())
                .discountAmount(request.getDiscountAmount())
                .taxAmount(request.getTaxAmount())
                .finalAmount(request.getFinalAmount())
                .validUntil(request.getValidUntil())
                .notes(request.getNotes())
                .customer(customer)
                .opportunity(opportunity)
                .owner(owner)
                .build();

        if (request.getItems() != null && !request.getItems().isEmpty()) {
            List<QuotationItem> items = request.getItems().stream()
                    .map(itemReq -> {
                        QuotationItem item = QuotationItem.builder()
                                .quotation(quotation)
                                .productName(itemReq.getProductName())
                                .quantity(itemReq.getQuantity())
                                .unitPrice(itemReq.getUnitPrice())
                                .discount(itemReq.getDiscount())
                                .build();
                        item.calculateTotalPrice();
                        return item;
                    })
                    .collect(Collectors.toList());
            quotation.setItems(items);

            // Re-calculate sum dynamically to match exactly
            BigDecimal total = items.stream().map(QuotationItem::getTotalPrice).reduce(BigDecimal.ZERO, BigDecimal::add);
            quotation.setTotalAmount(total);
            BigDecimal discount = request.getDiscountAmount() != null ? request.getDiscountAmount() : BigDecimal.ZERO;
            BigDecimal tax = request.getTaxAmount() != null ? request.getTaxAmount() : BigDecimal.ZERO;
            quotation.setFinalAmount(total.subtract(discount).add(tax));
        }

        Quotation saved = quotationRepository.save(quotation);
        log.info("Created quotation: {}", saved.getQuotationNumber());

        auditLogService.log("CREATE_QUOTATION", "Quotation", saved.getId(), null, saved.getQuotationNumber() + " - " + saved.getTitle(), performedBy, ipAddress);

        return quotationMapper.toResponse(saved);
    }

    @Override
    public QuotationResponse update(Long id, UpdateQuotationRequest request, String performedBy, String ipAddress) {
        Quotation quotation = quotationRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation", id));

        if (!request.getQuotationNumber().equals(quotation.getQuotationNumber())
                && quotationRepository.existsByQuotationNumberAndIdNotAndIsDeletedFalse(request.getQuotationNumber(), id)) {
            throw new DuplicateResourceException("Quotation", "quotationNumber", request.getQuotationNumber());
        }

        Customer customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));

        Opportunity opportunity = null;
        if (request.getOpportunityId() != null) {
            opportunity = opportunityRepository.findByIdAndIsDeletedFalse(request.getOpportunityId())
                    .orElseThrow(() -> new ResourceNotFoundException("Opportunity", request.getOpportunityId()));
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        String oldVal = quotation.getQuotationNumber() + " - " + quotation.getTitle();

        quotation.setQuotationNumber(request.getQuotationNumber());
        quotation.setTitle(request.getTitle());
        quotation.setStatus(request.getStatus());
        quotation.setTotalAmount(request.getTotalAmount());
        quotation.setDiscountAmount(request.getDiscountAmount());
        quotation.setTaxAmount(request.getTaxAmount());
        quotation.setFinalAmount(request.getFinalAmount());
        quotation.setValidUntil(request.getValidUntil());
        quotation.setNotes(request.getNotes());
        quotation.setCustomer(customer);
        quotation.setOpportunity(opportunity);
        quotation.setOwner(owner);

        if (request.getItems() != null) {
            quotation.getItems().clear();
            if (!request.getItems().isEmpty()) {
                List<QuotationItem> items = request.getItems().stream()
                        .map(itemReq -> {
                            QuotationItem item = QuotationItem.builder()
                                    .quotation(quotation)
                                    .productName(itemReq.getProductName())
                                    .quantity(itemReq.getQuantity())
                                    .unitPrice(itemReq.getUnitPrice())
                                    .discount(itemReq.getDiscount())
                                    .build();
                            item.calculateTotalPrice();
                            return item;
                        })
                        .collect(Collectors.toList());
                quotation.getItems().addAll(items);

                // Re-calculate sum dynamically
                BigDecimal total = items.stream().map(QuotationItem::getTotalPrice).reduce(BigDecimal.ZERO, BigDecimal::add);
                quotation.setTotalAmount(total);
                BigDecimal discount = request.getDiscountAmount() != null ? request.getDiscountAmount() : BigDecimal.ZERO;
                BigDecimal tax = request.getTaxAmount() != null ? request.getTaxAmount() : BigDecimal.ZERO;
                quotation.setFinalAmount(total.subtract(discount).add(tax));
            }
        }

        Quotation saved = quotationRepository.save(quotation);
        log.info("Updated quotation: {}", saved.getQuotationNumber());

        auditLogService.log("UPDATE_QUOTATION", "Quotation", saved.getId(), oldVal, saved.getQuotationNumber() + " - " + saved.getTitle(), performedBy, ipAddress);

        return quotationMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public QuotationResponse getById(Long id) {
        Quotation quotation = quotationRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation", id));
        return quotationMapper.toResponse(quotation);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<QuotationResponse> getAll(String search, String status, Long customerId, Long opportunityId, Long ownerId, Pageable pageable) {
        Specification<Quotation> spec = Specification.where(QuotationSpecification.notDeleted())
                .and(QuotationSpecification.search(search))
                .and(QuotationSpecification.hasStatus(status))
                .and(QuotationSpecification.hasCustomer(customerId))
                .and(QuotationSpecification.hasOpportunity(opportunityId))
                .and(QuotationSpecification.hasOwner(ownerId));

        Page<Quotation> page = quotationRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(quotationMapper::toResponse));
    }

    @Override
    public void delete(Long id, String performedBy, String ipAddress) {
        Quotation quotation = quotationRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quotation", id));
        quotation.setIsDeleted(true);
        quotationRepository.save(quotation);
        log.info("Soft-deleted quotation: {}", quotation.getQuotationNumber());

        auditLogService.log("DELETE_QUOTATION", "Quotation", quotation.getId(), quotation.getQuotationNumber(), "isDeleted=true", performedBy, ipAddress);
    }
}