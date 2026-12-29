package com.abctech.crm.lead.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.lead.dto.request.ConvertLeadRequest;
import com.abctech.crm.lead.dto.request.CreateLeadRequest;
import com.abctech.crm.lead.dto.request.UpdateLeadRequest;
import com.abctech.crm.lead.dto.response.LeadResponse;
import org.springframework.data.domain.Pageable;

public interface LeadService {

    LeadResponse create(CreateLeadRequest request);

    LeadResponse update(Long id, UpdateLeadRequest request);

    LeadResponse getById(Long id);

    PageResponse<LeadResponse> getAll(String search, String status, String source, Boolean isConverted, Long ownerId, Pageable pageable);

    void delete(Long id);

    CustomerResponse convertToCustomer(Long id, ConvertLeadRequest request);
}
