package com.abctech.crm.audit.service;

import com.abctech.crm.audit.dto.response.AuditLogResponse;
import com.abctech.crm.common.PageResponse;
import org.springframework.data.domain.Pageable;

public interface AuditLogService {
    void log(String action, String entityType, Long entityId, String oldValue, String newValue, String performedBy, String ipAddress);
    PageResponse<AuditLogResponse> getAll(String search, Pageable pageable);
}