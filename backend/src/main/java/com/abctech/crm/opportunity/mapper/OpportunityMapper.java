package com.abctech.crm.opportunity.mapper;

import com.abctech.crm.opportunity.entity.Opportunity;
import com.abctech.crm.opportunity.dto.response.OpportunityResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

@Mapper(
    config = com.abctech.crm.mapper.MapperConfig.class,
    uses = {com.abctech.crm.customer.mapper.CustomerMapper.class, com.abctech.crm.lead.mapper.LeadMapper.class}
)
public interface OpportunityMapper {

    @Mapping(target = "owner", expression = "java(mapOwner(opportunity.getOwner()))")
    OpportunityResponse toResponse(Opportunity opportunity);

    default OpportunityResponse.OwnerInfo mapOwner(User owner) {
        if (owner == null) return null;
        return OpportunityResponse.OwnerInfo.builder()
                .id(owner.getId())
                .username(owner.getUsername())
                .fullName(owner.getFullName())
                .email(owner.getEmail())
                .build();
    }
}