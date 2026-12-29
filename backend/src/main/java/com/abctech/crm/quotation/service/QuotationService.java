package com.abctech.crm.quotation.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.quotation.dto.request.CreateQuotationRequest;
import com.abctech.crm.quotation.dto.request.UpdateQuotationRequest;
import com.abctech.crm.quotation.dto.response.QuotationResponse;
import org.springframework.data.domain.Pageable;

public interface QuotationService {
    QuotationResponse create(CreateQuotationRequest request, String performedBy, String ipAddress);
    QuotationResponse update(Long id, UpdateQuotationRequest request, String performedBy, String ipAddress);
    QuotationResponse getById(Long id);
    PageResponse<QuotationResponse> getAll(String search, String status, Long customerId, Long opportunityId, Long ownerId, Pageable pageable);
    void delete(Long id, String performedBy, String ipAddress);
}