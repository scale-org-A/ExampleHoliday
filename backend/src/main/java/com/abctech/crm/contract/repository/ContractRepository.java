package com.abctech.crm.contract.repository;

import com.abctech.crm.contract.entity.Contract;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.Optional;

@Repository
public interface ContractRepository extends JpaRepository<Contract, Long>, JpaSpecificationExecutor<Contract> {

    Optional<Contract> findByIdAndIsDeletedFalse(Long id);

    boolean existsByContractNumberAndIsDeletedFalse(String contractNumber);

    boolean existsByContractNumberAndIdNotAndIsDeletedFalse(String contractNumber, Long id);

    @Query("SELECT SUM(c.value) FROM Contract c WHERE c.isDeleted = false AND c.status = 'ACTIVE'")
    BigDecimal sumActiveContractsValue();
}