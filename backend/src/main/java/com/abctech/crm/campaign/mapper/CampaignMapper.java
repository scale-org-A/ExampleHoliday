package com.abctech.crm.campaign.mapper;

import com.abctech.crm.campaign.dto.response.CampaignResponse;
import com.abctech.crm.campaign.entity.Campaign;
import org.mapstruct.Mapper;

/**
 * MapStruct mapper for Campaign entity.
 */
@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface CampaignMapper {

    CampaignResponse toResponse(Campaign campaign);
}
