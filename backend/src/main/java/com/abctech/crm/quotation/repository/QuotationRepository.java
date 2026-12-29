package com.abctech.crm.quotation.repository;

import com.abctech.crm.quotation.entity.Quotation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface QuotationRepository extends JpaRepository<Quotation, Long>, JpaSpecificationExecutor<Quotation> {

    Optional<Quotation> findByIdAndIsDeletedFalse(Long id);

    boolean existsByQuotationNumberAndIsDeletedFalse(String quotationNumber);

    boolean existsByQuotationNumberAndIdNotAndIsDeletedFalse(String quotationNumber, Long id);
}