package com.abctech.crm.campaign.service;

import com.abctech.crm.campaign.dto.request.CreateCampaignRequest;
import com.abctech.crm.campaign.dto.request.UpdateCampaignRequest;
import com.abctech.crm.campaign.dto.response.CampaignResponse;
import com.abctech.crm.common.PageResponse;
import org.springframework.data.domain.Pageable;

import java.util.List;

/**
 * Campaign service interface.
 */
public interface CampaignService {

    CampaignResponse create(CreateCampaignRequest request);

    CampaignResponse update(Long id, UpdateCampaignRequest request);

    CampaignResponse getById(Long id);

    PageResponse<CampaignResponse> getAll(String search, String status, String type, Pageable pageable);

    List<CampaignResponse> getAllActive();

    void delete(Long id);
}
