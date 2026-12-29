package com.abctech.crm.opportunity.service;

import com.abctech.crm.common.PageResponse;
import com.abctech.crm.opportunity.dto.request.CreateOpportunityRequest;
import com.abctech.crm.opportunity.dto.request.UpdateOpportunityRequest;
import com.abctech.crm.opportunity.dto.response.OpportunityResponse;
import org.springframework.data.domain.Pageable;

public interface OpportunityService {

    OpportunityResponse create(CreateOpportunityRequest request);

    OpportunityResponse update(Long id, UpdateOpportunityRequest request);

    OpportunityResponse getById(Long id);

    PageResponse<OpportunityResponse> getAll(String search, String stage, String status, Long customerId, Long leadId, Long ownerId, Pageable pageable);

    void delete(Long id);

    /**
     * Update only the stage of an opportunity and auto-calculate probability per BR-006.
     * BR-007: CLOSED_WON cannot be changed unless caller has Manager role.
     */
    OpportunityResponse updateStage(Long id, String stage, String currentUserRole);
}
