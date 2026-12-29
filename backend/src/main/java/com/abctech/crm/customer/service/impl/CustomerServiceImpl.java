package com.abctech.crm.customer.service.impl;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.customer.dto.request.CreateCustomerRequest;
import com.abctech.crm.customer.dto.request.UpdateCustomerRequest;
import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.mapper.CustomerMapper;
import com.abctech.crm.customer.repository.CustomerRepository;
import com.abctech.crm.customer.service.CustomerService;
import com.abctech.crm.customer.specification.CustomerSpecification;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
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
 * Customer service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;
    private final CustomerMapper customerMapper;

    @Override
    public CustomerResponse create(CreateCustomerRequest request) {
        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            if (customerRepository.existsByEmailAndIsDeletedFalse(request.getEmail())) {
                throw new DuplicateResourceException("Customer", "email", request.getEmail());
            }
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        Customer customer = Customer.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .company(request.getCompany())
                .address(request.getAddress())
                .status(request.getStatus())
                .source(request.getSource())
                .owner(owner)
                .build();

        Customer saved = customerRepository.save(customer);
        log.info("Created customer: {}", saved.getName());
        return customerMapper.toResponse(saved);
    }

    @Override
    public CustomerResponse update(Long id, UpdateCustomerRequest request) {
        Customer customer = customerRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", id));

        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            if (!request.getEmail().equals(customer.getEmail())
                    && customerRepository.existsByEmailAndIdNotAndIsDeletedFalse(request.getEmail(), id)) {
                throw new DuplicateResourceException("Customer", "email", request.getEmail());
            }
        }

        User owner = null;
        if (request.getOwnerId() != null) {
            owner = userRepository.findByIdAndIsDeletedFalse(request.getOwnerId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", request.getOwnerId()));
        }

        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setCompany(request.getCompany());
        customer.setAddress(request.getAddress());
        customer.setStatus(request.getStatus());
        customer.setSource(request.getSource());
        customer.setOwner(owner);

        Customer saved = customerRepository.save(customer);
        log.info("Updated customer: {}", saved.getName());
        return customerMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public CustomerResponse getById(Long id) {
        Customer customer = customerRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", id));
        return customerMapper.toResponse(customer);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<CustomerResponse> getAll(String search, String status, String source, Long ownerId, Pageable pageable) {
        Specification<Customer> spec = Specification.where(CustomerSpecification.notDeleted())
                .and(CustomerSpecification.search(search))
                .and(CustomerSpecification.hasStatus(status))
                .and(CustomerSpecification.hasSource(source))
                .and(CustomerSpecification.hasOwner(ownerId));

        Page<Customer> page = customerRepository.findAll(spec, pageable);
        Page<CustomerResponse> responsePage = page.map(customerMapper::toResponse);
        return PageResponse.of(responsePage);
    }

    @Override
    public void delete(Long id) {
        Customer customer = customerRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer", id));
        customer.setIsDeleted(true);
        customerRepository.save(customer);
        log.info("Soft-deleted customer: {}", customer.getName());
    }
}
