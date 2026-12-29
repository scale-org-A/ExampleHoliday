package com.abctech.crm.customer.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.dto.request.CreateCustomerRequest;
import com.abctech.crm.customer.dto.request.UpdateCustomerRequest;
import com.abctech.crm.customer.dto.response.CustomerResponse;
import org.springframework.data.domain.Pageable;

public interface CustomerService {

    CustomerResponse create(CreateCustomerRequest request);

    CustomerResponse update(Long id, UpdateCustomerRequest request);

    CustomerResponse getById(Long id);

    PageResponse<CustomerResponse> getAll(String search, String status, String source, Long ownerId, Pageable pageable);

    void delete(Long id);
}
