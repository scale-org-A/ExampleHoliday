package com.abctech.crm.ticket.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.contact.entity.Contact;
import com.abctech.crm.contact.repository.ContactRepository;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.ticket.dto.request.CreateTicketRequest;
import com.abctech.crm.ticket.dto.request.UpdateTicketRequest;
import com.abctech.crm.ticket.dto.response.TicketResponse;
import com.abctech.crm.ticket.entity.Ticket;
import com.abctech.crm.ticket.mapper.TicketMapper;
import com.abctech.crm.ticket.repository.TicketRepository;
import com.abctech.crm.ticket.service.TicketService;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service implementation for Ticket CRUD operations.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final CustomerRepository customerRepository;
    private final ContactRepository contactRepository;
    private final UserRepository userRepository;
    private final TicketMapper ticketMapper;

    @Override
    public TicketResponse create(CreateTicketRequest request) {
        Customer customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));

        Contact contact = null;
        if (request.getContactId() != null) {
            contact = contactRepository.findByIdAndIsDeletedFalse(request.getContactId())
                    .orElseThrow(() -> new ResourceNotFoundException("Contact", request.getContactId()));
        }

        User assignedTo = null;
        if (request.getAssignedToId() != null) {
            assignedTo = userRepository.findByIdAndIsDeletedFalse(request.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getAssignedToId()));
        }

        if (ticketRepository.existsByTicketNumberAndIsDeletedFalse(request.getTicketNumber())) {
            throw new DuplicateResourceException("Ticket", "ticketNumber", request.getTicketNumber());
        }

        Ticket ticket = Ticket.builder()
                .customer(customer)
                .contact(contact)
                .assignedTo(assignedTo)
                .ticketNumber(request.getTicketNumber())
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus() != null ? request.getStatus().toUpperCase() : "NEW")
                .priority(request.getPriority() != null ? request.getPriority().toUpperCase() : "MEDIUM")
                .build();

        Ticket saved = ticketRepository.save(ticket);
        log.info("Created support ticket: {} for customer: {}", saved.getTicketNumber(), customer.getName());
        return ticketMapper.toResponse(saved);
    }

    @Override
    public TicketResponse update(Long id, UpdateTicketRequest request) {
        Ticket ticket = ticketRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", id));

        if (request.getContactId() != null) {
            Contact contact = contactRepository.findByIdAndIsDeletedFalse(request.getContactId())
                    .orElseThrow(() -> new ResourceNotFoundException("Contact", request.getContactId()));
            ticket.setContact(contact);
        }

        if (request.getAssignedToId() != null) {
            User assignedTo = userRepository.findByIdAndIsDeletedFalse(request.getAssignedToId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getAssignedToId()));
            ticket.setAssignedTo(assignedTo);
        }

        if (request.getTitle() != null) ticket.setTitle(request.getTitle());
        if (request.getDescription() != null) ticket.setDescription(request.getDescription());
        if (request.getStatus() != null) ticket.setStatus(request.getStatus().toUpperCase());
        if (request.getPriority() != null) ticket.setPriority(request.getPriority().toUpperCase());

        Ticket saved = ticketRepository.save(ticket);
        log.info("Updated support ticket: {}", saved.getTicketNumber());
        return ticketMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public TicketResponse getById(Long id) {
        Ticket ticket = ticketRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", id));
        return ticketMapper.toResponse(ticket);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<TicketResponse> getByCustomerId(Long customerId, Pageable pageable) {
        Page<Ticket> page = ticketRepository.findAllByCustomerIdAndIsDeletedFalse(customerId, pageable);
        return PageResponse.of(page.map(ticketMapper::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<TicketResponse> getAll(String search, String status, String priority, Pageable pageable) {
        Specification<Ticket> spec = Specification.where(
                (root, query, cb) -> cb.equal(root.get("isDeleted"), false));

        if (search != null && !search.isBlank()) {
            String pattern = "%" + search.toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.or(
                    cb.like(cb.lower(root.get("ticketNumber")), pattern),
                    cb.like(cb.lower(root.get("title")), pattern),
                    cb.like(cb.lower(root.get("description")), pattern)
            ));
        }

        if (status != null && !status.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("status"), status.toUpperCase()));
        }

        if (priority != null && !priority.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("priority"), priority.toUpperCase()));
        }

        Page<Ticket> page = ticketRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(ticketMapper::toResponse));
    }

    @Override
    public void delete(Long id) {
        Ticket ticket = ticketRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", id));
        ticket.setIsDeleted(true);
        ticketRepository.save(ticket);
        log.info("Soft-deleted ticket: {}", ticket.getTicketNumber());
    }
}
