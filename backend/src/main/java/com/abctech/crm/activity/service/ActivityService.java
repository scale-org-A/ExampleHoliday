package com.abctech.crm.activity.service;

import com.abctech.crm.activity.dto.request.CreateActivityRequest;
import com.abctech.crm.activity.dto.request.UpdateActivityRequest;
import com.abctech.crm.activity.dto.response.ActivityResponse;
import com.abctech.crm.common.PageResponse;
import org.springframework.data.domain.Pageable;

public interface ActivityService {
    ActivityResponse create(CreateActivityRequest request, String performedBy, String ipAddress);
    ActivityResponse update(Long id, UpdateActivityRequest request, String performedBy, String ipAddress);
    ActivityResponse getById(Long id);
    PageResponse<ActivityResponse> getAll(String search, String type, String status, Long userId, Long customerId, Long leadId, Pageable pageable);
    void delete(Long id, String performedBy, String ipAddress);
}