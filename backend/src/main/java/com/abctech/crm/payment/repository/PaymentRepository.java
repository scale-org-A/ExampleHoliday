package com.abctech.crm.payment.repository;

import com.abctech.crm.payment.entity.Payment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

/**
 * Payment JPA repository.
 */
@Repository
public interface PaymentRepository extends
        JpaRepository<Payment, Long>,
        JpaSpecificationExecutor<Payment> {

    Optional<Payment> findByIdAndIsDeletedFalse(Long id);

    boolean existsByPaymentNumberAndIsDeletedFalse(String paymentNumber);

    List<Payment> findAllByContractIdAndIsDeletedFalse(Long contractId);

    Page<Payment> findAllByContractIdAndIsDeletedFalse(Long contractId, Pageable pageable);

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.contract.id = :contractId AND p.status = 'COMPLETED' AND p.isDeleted = false")
    BigDecimal sumCompletedPaymentsByContractId(@Param("contractId") Long contractId);
}
