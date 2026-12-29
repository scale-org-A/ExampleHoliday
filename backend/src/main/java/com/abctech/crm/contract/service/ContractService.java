package com.abctech.crm.contract.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.contract.dto.request.CreateContractRequest;
import com.abctech.crm.contract.dto.request.RenewContractRequest;
import com.abctech.crm.contract.dto.request.UpdateContractRequest;
import com.abctech.crm.contract.dto.response.ContractResponse;
import org.springframework.data.domain.Pageable;

public interface ContractService {
    ContractResponse create(CreateContractRequest request, String performedBy, String ipAddress);
    ContractResponse update(Long id, UpdateContractRequest request, String performedBy, String ipAddress);
    ContractResponse getById(Long id);
    PageResponse<ContractResponse> getAll(String search, String status, Long customerId, Long quotationId, Long ownerId, Pageable pageable);
    void delete(Long id, String performedBy, String ipAddress);
    ContractResponse renewContract(Long id, RenewContractRequest request, String performedBy, String ipAddress);
    ContractResponse cancelContract(Long id, String performedBy, String ipAddress);
}