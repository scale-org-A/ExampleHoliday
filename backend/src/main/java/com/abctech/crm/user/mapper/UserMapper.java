package com.abctech.crm.user.mapper;

import com.abctech.crm.auth.dto.response.AuthResponse;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.user.dto.response.UserResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;
import org.springframework.security.core.GrantedAuthority;

import java.util.Set;
import java.util.stream.Collectors;

/**
 * User mapper using MapStruct.
 */
@Mapper(
        componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE,
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface UserMapper {

    @Mapping(target = "fullName", expression = "java(user.getFullName())")
    @Mapping(target = "roles", expression = "java(mapRoles(user.getRoles()))")
    @Mapping(target = "permissions", expression = "java(mapPermissions(user))")
    @Mapping(target = "department", expression = "java(mapDepartment(user.getDepartment()))")
    UserResponse toResponse(User user);

    default UserResponse.DepartmentInfo mapDepartment(com.abctech.crm.department.entity.Department department) {
        if (department == null) return null;
        return UserResponse.DepartmentInfo.builder()
                .id(department.getId())
                .name(department.getName())
                .build();
    }

    @Mapping(target = "fullName", expression = "java(user.getFullName())")
    @Mapping(target = "roles", expression = "java(mapRolesToStrings(user.getRoles()))")
    @Mapping(target = "permissions", expression = "java(mapPermissions(user))")
    AuthResponse.UserInfo toUserInfo(User user);

    default Set<UserResponse.RoleInfo> mapRoles(Set<Role> roles) {
        if (roles == null) return Set.of();
        return roles.stream()
                .map(r -> UserResponse.RoleInfo.builder()
                        .id(r.getId())
                        .name(r.getName())
                        .description(r.getDescription())
                        .build())
                .collect(Collectors.toSet());
    }

    default Set<String> mapRolesToStrings(Set<Role> roles) {
        if (roles == null) return Set.of();
        return roles.stream().map(Role::getName).collect(Collectors.toSet());
    }

    default Set<String> mapPermissions(User user) {
        if (user.getRoles() == null) return Set.of();
        return user.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .filter(a -> !a.startsWith("ROLE_"))
                .collect(Collectors.toSet());
    }
}
