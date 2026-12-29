package com.abctech.crm.lead.mapper;

import com.abctech.crm.lead.entity.Lead;
import com.abctech.crm.lead.dto.response.LeadResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface LeadMapper {

    @Mapping(target = "fullName", expression = "java(lead.getFullName())")
    @Mapping(target = "owner", expression = "java(mapOwner(lead.getOwner()))")
    @Mapping(target = "campaign", expression = "java(mapCampaign(lead.getCampaign()))")
    LeadResponse toResponse(Lead lead);

    default LeadResponse.CampaignInfo mapCampaign(com.abctech.crm.campaign.entity.Campaign campaign) {
        if (campaign == null) return null;
        return LeadResponse.CampaignInfo.builder()
                .id(campaign.getId())
                .name(campaign.getName())
                .build();
    }

    default LeadResponse.OwnerInfo mapOwner(User owner) {
        if (owner == null) return null;
        return LeadResponse.OwnerInfo.builder()
                .id(owner.getId())
                .username(owner.getUsername())
                .fullName(owner.getFullName())
                .email(owner.getEmail())
                .build();
    }
}