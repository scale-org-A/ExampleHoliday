package com.abctech.crm.customer.mapper;

import com.abctech.crm.customer.entity.Customer;
import com.abctech.crm.customer.dto.response.CustomerResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

import java.util.Set;

@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface CustomerMapper {

    @Mapping(target = "owner", expression = "java(mapOwner(customer.getOwner()))")
    CustomerResponse toResponse(Customer customer);

    default CustomerResponse.OwnerInfo mapOwner(User owner) {
        if (owner == null) return null;
        return CustomerResponse.OwnerInfo.builder()
                .id(owner.getId())
                .username(owner.getUsername())
                .fullName(owner.getFullName())
                .email(owner.getEmail())
                .build();
    }
}