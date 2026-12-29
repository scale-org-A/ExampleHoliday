package com.abctech.crm.contract.mapper;

import com.abctech.crm.contract.entity.Contract;
import com.abctech.crm.contract.dto.response.ContractResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

@Mapper(
    config = com.abctech.crm.mapper.MapperConfig.class,
    uses = {com.abctech.crm.customer.mapper.CustomerMapper.class, com.abctech.crm.quotation.mapper.QuotationMapper.class}
)
public interface ContractMapper {

    @Mapping(target = "owner", expression = "java(mapOwner(contract.getOwner()))")
    ContractResponse toResponse(Contract contract);

    default ContractResponse.OwnerInfo mapOwner(User owner) {
        if (owner == null) return null;
        return ContractResponse.OwnerInfo.builder()
                .id(owner.getId())
                .username(owner.getUsername())
                .fullName(owner.getFullName())
                .build();
    }
}