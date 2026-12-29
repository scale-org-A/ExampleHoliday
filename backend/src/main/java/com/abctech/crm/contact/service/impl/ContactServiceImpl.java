package com.abctech.crm.contact.service.impl;

import com.abctech.crm.contact.dto.request.CreateContactRequest;
import com.abctech.crm.contact.dto.request.UpdateContactRequest;
import com.abctech.crm.contact.dto.response.ContactResponse;
import com.abctech.crm.contact.entity.Contact;
import com.abctech.crm.contact.mapper.ContactMapper;
import com.abctech.crm.contact.repository.ContactRepository;
import com.abctech.crm.contact.service.ContactService;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Contact service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class ContactServiceImpl implements ContactService {

    private final ContactRepository contactRepository;
    private final CustomerRepository customerRepository;
    private final ContactMapper contactMapper;

    @Override
    public ContactResponse create(CreateContactRequest request) {
        Customer customer = customerRepository.findByIdAndIsDeletedFalse(request.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer", request.getCustomerId()));

        Contact contact = Contact.builder()
                .customer(customer)
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .jobTitle(request.getJobTitle())
                .department(request.getDepartment())
                .notes(request.getNotes())
                .build();

        Contact saved = contactRepository.save(contact);
        log.info("Created contact: {} for customer: {}", saved.getFullName(), customer.getName());
        return contactMapper.toResponse(saved);
    }

    @Override
    public ContactResponse update(Long id, UpdateContactRequest request) {
        Contact contact = contactRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", id));

        if (request.getFirstName() != null) contact.setFirstName(request.getFirstName());
        if (request.getLastName() != null) contact.setLastName(request.getLastName());
        if (request.getEmail() != null) contact.setEmail(request.getEmail());
        if (request.getPhone() != null) contact.setPhone(request.getPhone());
        if (request.getJobTitle() != null) contact.setJobTitle(request.getJobTitle());
        if (request.getDepartment() != null) contact.setDepartment(request.getDepartment());
        if (request.getNotes() != null) contact.setNotes(request.getNotes());

        Contact saved = contactRepository.save(contact);
        log.info("Updated contact: {}", saved.getFullName());
        return contactMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public ContactResponse getById(Long id) {
        Contact contact = contactRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", id));
        return contactMapper.toResponse(contact);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ContactResponse> getByCustomerId(Long customerId) {
        return contactRepository.findByCustomerIdAndIsDeletedFalse(customerId)
                .stream()
                .map(contactMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void delete(Long id) {
        Contact contact = contactRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", id));
        contact.setIsDeleted(true);
        contactRepository.save(contact);
        log.info("Soft-deleted contact: {}", contact.getFullName());
    }
}
