package com.abctech.crm.payment.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.repository.ContractRepository;
import com.abctech.crm.exception.BusinessException;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.payment.dto.request.CreatePaymentRequest;
import com.abctech.crm.payment.dto.request.UpdatePaymentRequest;
import com.abctech.crm.payment.dto.response.PaymentResponse;
import com.abctech.crm.payment.entity.Payment;
import com.abctech.crm.payment.mapper.PaymentMapper;
import com.abctech.crm.payment.repository.PaymentRepository;
import com.abctech.crm.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service implementation for Payment operations.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final ContractRepository contractRepository;
    private final PaymentMapper paymentMapper;

    @Override
    public PaymentResponse create(CreatePaymentRequest request) {
        Contract contract = contractRepository.findByIdAndIsDeletedFalse(request.getContractId())
                .orElseThrow(() -> new ResourceNotFoundException("Contract", request.getContractId()));

        if (paymentRepository.existsByPaymentNumberAndIsDeletedFalse(request.getPaymentNumber())) {
            throw new DuplicateResourceException("Payment", "paymentNumber", request.getPaymentNumber());
        }

        // Business Rule validation: Accumulated completed payment check
        if ("COMPLETED".equalsIgnoreCase(request.getStatus())) {
            BigDecimal existingCompleted = paymentRepository.sumCompletedPaymentsByContractId(contract.getId());
            BigDecimal contractValue = contract.getValue() != null ? contract.getValue() : BigDecimal.ZERO;
            BigDecimal newTotal = existingCompleted.add(request.getAmount());

            if (newTotal.compareTo(contractValue) > 0) {
                throw new BusinessException(
                        "Total completed payments (" + newTotal + ") cannot exceed contract value (" + contractValue + ")",
                        "PAY_001", HttpStatus.BAD_REQUEST);
            }
        }

        Payment payment = Payment.builder()
                .contract(contract)
                .paymentNumber(request.getPaymentNumber())
                .amount(request.getAmount())
                .paymentDate(request.getPaymentDate())
                .paymentMethod(request.getPaymentMethod())
                .status(request.getStatus() != null ? request.getStatus().toUpperCase() : "PENDING")
                .notes(request.getNotes())
                .build();

        Payment saved = paymentRepository.save(payment);
        log.info("Created payment installment: {} for contract: {}", saved.getPaymentNumber(), contract.getContractNumber());
        return paymentMapper.toResponse(saved);
    }

    @Override
    public PaymentResponse update(Long id, UpdatePaymentRequest request) {
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", id));

        Contract contract = payment.getContract();

        BigDecimal amount = request.getAmount() != null ? request.getAmount() : payment.getAmount();
        String status = request.getStatus() != null ? request.getStatus().toUpperCase() : payment.getStatus();

        // Business Rule validation: Accumulated completed payment check on status/amount change
        if ("COMPLETED".equalsIgnoreCase(status)) {
            // Sum other completed payments excluding the current one
            BigDecimal existingCompleted = paymentRepository.findAllByContractIdAndIsDeletedFalse(contract.getId())
                    .stream()
                    .filter(p -> "COMPLETED".equalsIgnoreCase(p.getStatus()) && !p.getId().equals(id))
                    .map(Payment::getAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            BigDecimal contractValue = contract.getValue() != null ? contract.getValue() : BigDecimal.ZERO;
            BigDecimal newTotal = existingCompleted.add(amount);

            if (newTotal.compareTo(contractValue) > 0) {
                throw new BusinessException(
                        "Total completed payments (" + newTotal + ") cannot exceed contract value (" + contractValue + ")",
                        "PAY_001", HttpStatus.BAD_REQUEST);
            }
        }

        if (request.getAmount() != null) payment.setAmount(request.getAmount());
        if (request.getPaymentDate() != null) payment.setPaymentDate(request.getPaymentDate());
        if (request.getPaymentMethod() != null) payment.setPaymentMethod(request.getPaymentMethod());
        if (request.getStatus() != null) payment.setStatus(request.getStatus().toUpperCase());
        if (request.getNotes() != null) payment.setNotes(request.getNotes());

        Payment saved = paymentRepository.save(payment);
        log.info("Updated payment installment: {}", saved.getPaymentNumber());
        return paymentMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse getById(Long id) {
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", id));
        return paymentMapper.toResponse(payment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getByContractId(Long contractId) {
        return paymentRepository.findAllByContractIdAndIsDeletedFalse(contractId)
                .stream()
                .map(paymentMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<PaymentResponse> getByContractId(Long contractId, Pageable pageable) {
        Page<Payment> page = paymentRepository.findAllByContractIdAndIsDeletedFalse(contractId, pageable);
        return PageResponse.of(page.map(paymentMapper::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public BigDecimal getCompletedPaymentsSum(Long contractId) {
        return paymentRepository.sumCompletedPaymentsByContractId(contractId);
    }

    @Override
    public void delete(Long id) {
        Payment payment = paymentRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Payment", id));
        payment.setIsDeleted(true);
        paymentRepository.save(payment);
        log.info("Soft-deleted payment installment: {}", payment.getPaymentNumber());
    }
}
