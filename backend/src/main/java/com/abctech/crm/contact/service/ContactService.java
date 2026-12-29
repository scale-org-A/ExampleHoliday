package com.abctech.crm.contact.service;

import com.abctech.crm.contact.dto.request.CreateContactRequest;
import com.abctech.crm.contact.dto.request.UpdateContactRequest;
import com.abctech.crm.contact.dto.response.ContactResponse;

import java.util.List;

/**
 * Contact service interface.
 */
public interface ContactService {

    ContactResponse create(CreateContactRequest request);

    ContactResponse update(Long id, UpdateContactRequest request);

    ContactResponse getById(Long id);

    List<ContactResponse> getByCustomerId(Long customerId);

    void delete(Long id);
}
