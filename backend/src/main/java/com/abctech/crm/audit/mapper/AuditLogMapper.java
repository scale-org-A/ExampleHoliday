package com.abctech.crm.audit.mapper;

import com.abctech.crm.audit.entity.AuditLog;
import com.abctech.crm.audit.dto.response.AuditLogResponse;
import org.mapstruct.*;

@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface AuditLogMapper {
    AuditLogResponse toResponse(AuditLog auditLog);
}