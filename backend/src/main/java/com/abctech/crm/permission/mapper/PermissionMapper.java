package com.abctech.crm.permission.mapper;

import com.abctech.crm.permission.dto.response.PermissionResponse;
import com.abctech.crm.permission.entity.Permission;
import org.mapstruct.*;

/**
 * Permission mapper using MapStruct.
 */
@Mapper(
        componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface PermissionMapper {

    PermissionResponse toResponse(Permission permission);
}
