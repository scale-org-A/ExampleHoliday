package com.abctech.crm.quotation.repository;

import com.abctech.crm.quotation.entity.QuotationItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuotationItemRepository extends JpaRepository<QuotationItem, Long> {

    List<QuotationItem> findAllByQuotationId(Long quotationId);

    void deleteAllByQuotationId(Long quotationId);
}
