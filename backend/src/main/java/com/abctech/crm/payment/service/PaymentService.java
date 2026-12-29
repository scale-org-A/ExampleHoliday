package com.abctech.crm.payment.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.payment.dto.request.CreatePaymentRequest;
import com.abctech.crm.payment.dto.request.UpdatePaymentRequest;
import com.abctech.crm.payment.dto.response.PaymentResponse;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;

/**
 * Service interface for managing payments.
 */
public interface PaymentService {

    PaymentResponse create(CreatePaymentRequest request);

    PaymentResponse update(Long id, UpdatePaymentRequest request);

    PaymentResponse getById(Long id);

    List<PaymentResponse> getByContractId(Long contractId);

    PageResponse<PaymentResponse> getByContractId(Long contractId, Pageable pageable);

    BigDecimal getCompletedPaymentsSum(Long contractId);

    void delete(Long id);
}
