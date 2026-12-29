package com.abctech.crm.contact.mapper;

import com.abctech.crm.contact.dto.response.ContactResponse;
import com.abctech.crm.contact.entity.Contact;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

/**
 * MapStruct mapper for Contact entity.
 */
@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface ContactMapper {

    @Mapping(target = "customerId", source = "customer.id")
    @Mapping(target = "customerName", source = "customer.name")
    @Mapping(target = "fullName", expression = "java(contact.getFullName())")
    ContactResponse toResponse(Contact contact);
}
