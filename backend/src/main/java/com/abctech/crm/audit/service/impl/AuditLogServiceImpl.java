package com.abctech.crm.audit.service.impl;

import com.abctech.crm.audit.dto.response.AuditLogResponse;
import com.abctech.crm.audit.entity.AuditLog;
import com.abctech.crm.audit.mapper.AuditLogMapper;
import com.abctech.crm.audit.repository.AuditLogRepository;
import com.abctech.crm.audit.service.AuditLogService;
import com.abctech.crm.audit.specification.AuditLogSpecification;
import com.abctech.crm.common.PageResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogRepository auditLogRepository;
    private final AuditLogMapper auditLogMapper;

    @Override
    public void log(String action, String entityType, Long entityId, String oldValue, String newValue, String performedBy, String ipAddress) {
        AuditLog auditLog = AuditLog.builder()
                .action(action)
                .entityType(entityType)
                .entityId(entityId)
                .oldValue(oldValue)
                .newValue(newValue)
                .performedBy(performedBy)
                .ipAddress(ipAddress != null ? ipAddress : "0.0.0.0")
                .build();
        auditLogRepository.save(auditLog);
        log.debug("AuditLog saved: {} by {}", action, performedBy);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<AuditLogResponse> getAll(String search, Pageable pageable) {
        Specification<AuditLog> spec = Specification.where(AuditLogSpecification.notDeleted())
                .and(AuditLogSpecification.search(search));
        Page<AuditLog> page = auditLogRepository.findAll(spec, pageable);
        return PageResponse.of(page.map(auditLogMapper::toResponse));
    }
}