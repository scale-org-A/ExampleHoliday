package com.abctech.crm.ticket.repository;

import com.abctech.crm.ticket.entity.Ticket;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Ticket JPA repository.
 */
@Repository
public interface TicketRepository extends
        JpaRepository<Ticket, Long>,
        JpaSpecificationExecutor<Ticket> {

    Optional<Ticket> findByIdAndIsDeletedFalse(Long id);

    boolean existsByTicketNumberAndIsDeletedFalse(String ticketNumber);

    Page<Ticket> findAllByCustomerIdAndIsDeletedFalse(Long customerId, Pageable pageable);
}
