package com.abctech.crm.contract.service.impl;

import com.abctech.crm.audit.service.AuditLogService;
import com.abctech.crm.common.PageResponse;
import com.abctech.crm.contract.dto.request.CreateContractRequest;
import com.abctech.crm.contract.dto.request.RenewContractRequest;
import com.abctech.crm.contract.dto.request.UpdateContractRequest;
import com.abctech.crm.contract.dto.response.ContractResponse;
import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.mapper.ContractMapper;
import com.abctech.crm.contract.repository.ContractRepository;
import com.abctech.crm.contract.service.ContractService;
import com.abctech.crm.contract.specification.ContractSpecification;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.quotation.entity.Quotation;
import com.abctech.crm.quotation.repository.QuotationRepository;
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
public class ContractServiceImpl implements ContractService {

    private final ContractRepository contractRepository;
    private final CustomerRepository customerRepository;
    private final QuotationRepository quotationRepository;
    private final UserRepository userRepository;
    private final ContractMapper contractMapper;
    private final AuditLogService auditLogService;

    @Override
    public ContractResponse create(CreateContractRequest request, String performedBy, String ipAddress) {
        if (contractRepository.existsByContractNumberAndIsDeletedFalse(request.getContractNumber())) {
            throw new DuplicateResourceException("Contract", "contractNumber", request.getContractNumber());
        }

        Customer customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));

        Quotation quotation = null;
        if (request.getQuotationId() != null) {
            quotation = quotationRepository.findByIdAndIsDeletedFalse(request.getQuotationId())
                    .orElseThrow(() -> new ResourceNotFoundException("Quotation", request.getQuotationId()));
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        Contract contract = Contract.builder()
                .contractNumber(request.getContractNumber())
                .title(request.getTitle())
                .status(request.getStatus())
                .value(request.getValue())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .signedDate(request.getSignedDate())
                .notes(request.getNotes())
                .customer(customer)
                .quotation(quotation)
                .owner(owner)
                .build();

        Contract saved = contractRepository.save(contract);
        log.info("Created contract: {}", saved.getContractNumber());

        auditLogService.log("CREATE_CONTRACT", "Contract", saved.getId(), null, saved.getContractNumber() + " - " + saved.getTitle(), performedBy, ipAddress);

        return contractMapper.toResponse(saved);
    }

    @Override
    public ContractResponse update(Long id, UpdateContractRequest request, String performedBy, String ipAddress) {
        Contract contract = contractRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contract", id));

        if (!request.getContractNumber().equals(contract.getContractNumber())
                && contractRepository.existsByContractNumberAndIdNotAndIsDeletedFalse(request.getContractNumber(), id)) {
            throw new DuplicateResourceException("Contract", "contractNumber", request.getContractNumber());
        }

        Customer customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));

        Quotation quotation = null;
        if (request.getQuotationId() != null) {
            quotation = quotationRepository.findByIdAndIsDeletedFalse(request.getQuotationId())
                    .orElseThrow(() -> new ResourceNotFoundException("Quotation", request.getQuotationId()));
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        String oldVal = contract.getContractNumber() + " - " + contract.getTitle();

        contract.setContractNumber(request.getContractNumber());
        contract.setTitle(request.getTitle());
        contract.setStatus(request.getStatus());
        contract.setValue(request.getValue());
        contract.setStartDate(request.getStartDate());
        contract.setEndDate(request.getEndDate());
        contract.setSignedDate(request.getSignedDate());
        contract.setNotes(request.getNotes());
        contract.setCustomer(customer);
        contract.setQuotation(quotation);
        contract.setOwner(owner);

        Contract saved = contractRepository.save(contract);
        log.info("Updated contract: {}", saved.getContractNumber());

        auditLogService.log("UPDATE_CONTRACT", "Contract", saved.getId(), oldVal, saved.getContractNumber() + " - " + saved.getTitle(), performedBy, ipAddress);

        return contractMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public ContractResponse getById(Long id) {
        Contract contract = contractRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contract", id));
        return contractMapper.toResponse(contract);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<ContractResponse> getAll(String search, String status, Long customerId, Long quotationId, Long ownerId, Pageable pageable) {
        Specification<Contract> spec = Specification.where(ContractSpecification.notDeleted())
                .and(ContractSpecification.search(search))
                .and(ContractSpecification.hasStatus(status))
                .and(ContractSpecification.hasCustomer(customerId))
                .and(ContractSpecification.hasQuotation(quotationId))
                .and(ContractSpecification.hasOwner(ownerId));

        Page<Contract> page = contractRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(contractMapper::toResponse));
    }

    @Override
    public void delete(Long id, String performedBy, String ipAddress) {
        Contract contract = contractRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contract", id));
        contract.setIsDeleted(true);
        contractRepository.save(contract);
        log.info("Soft-deleted contract: {}", contract.getContractNumber());

        auditLogService.log("DELETE_CONTRACT", "Contract", contract.getId(), contract.getContractNumber(), "isDeleted=true", performedBy, ipAddress);
    }

    @Override
    public ContractResponse renewContract(Long id, RenewContractRequest request, String performedBy, String ipAddress) {
        Contract contract = contractRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contract", id));

        String oldVal = "EndDate: " + contract.getEndDate();
        contract.setEndDate(request.getNewEndDate());
        contract.setStatus("ACTIVE"); // Reactivate if it was expired
        if (request.getNotes() != null) {
            contract.setNotes(contract.getNotes() + "\n[Renewed]: " + request.getNotes());
        }

        Contract saved = contractRepository.save(contract);
        log.info("Renewed contract: {}", saved.getContractNumber());

        auditLogService.log("RENEW_CONTRACT", "Contract", saved.getId(), oldVal, "NewEndDate: " + saved.getEndDate(), performedBy, ipAddress);

        return contractMapper.toResponse(saved);
    }

    @Override
    public ContractResponse cancelContract(Long id, String performedBy, String ipAddress) {
        Contract contract = contractRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contract", id));

        String oldVal = "Status: " + contract.getStatus();
        contract.setStatus("CANCELLED");

        Contract saved = contractRepository.save(contract);
        log.info("Cancelled contract: {}", saved.getContractNumber());

        auditLogService.log("CANCEL_CONTRACT", "Contract", saved.getId(), oldVal, "Status: CANCELLED", performedBy, ipAddress);

        return contractMapper.toResponse(saved);
    }
}