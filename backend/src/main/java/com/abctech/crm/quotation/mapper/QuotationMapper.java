package com.abctech.crm.quotation.mapper;

import com.abctech.crm.quotation.entity.Quotation;
import com.abctech.crm.quotation.dto.response.QuotationResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

@Mapper(
    config = com.abctech.crm.mapper.MapperConfig.class,
    uses = {
        com.abctech.crm.customer.mapper.CustomerMapper.class, 
        com.abctech.crm.opportunity.mapper.OpportunityMapper.class,
        com.abctech.crm.quotation.mapper.QuotationItemMapper.class
    }
)
public interface QuotationMapper {

    @Mapping(target = "owner", expression = "java(mapOwner(quotation.getOwner()))")
    QuotationResponse toResponse(Quotation quotation);

    default QuotationResponse.OwnerInfo mapOwner(User owner) {
        if (owner == null) return null;
        return QuotationResponse.OwnerInfo.builder()
                .id(owner.getId())
                .username(owner.getUsername())
                .fullName(owner.getFullName())
                .build();
    }
}