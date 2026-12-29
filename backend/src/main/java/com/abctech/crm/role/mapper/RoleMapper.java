package com.abctech.crm.role.mapper;

import com.abctech.crm.permission.entity.Permission;
import com.abctech.crm.role.dto.response.RoleResponse;
import com.abctech.crm.role.entity.Role;
import org.mapstruct.*;

import java.util.Set;
import java.util.stream.Collectors;

/**
 * Role mapper using MapStruct.
 */
@Mapper(
        componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface RoleMapper {

    @Mapping(target = "permissions", expression = "java(mapPermissions(role.getPermissions()))")
    RoleResponse toResponse(Role role);

    default Set<RoleResponse.PermissionInfo> mapPermissions(Set<Permission> permissions) {
        if (permissions == null) return Set.of();
        return permissions.stream()
                .map(p -> RoleResponse.PermissionInfo.builder()
                        .id(p.getId())
                        .name(p.getName())
                        .description(p.getDescription())
                        .resource(p.getResource())
                        .action(p.getAction())
                        .build())
                .collect(Collectors.toSet());
    }
}
