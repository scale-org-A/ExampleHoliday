package com.abctech.crm.auth.mapper;

import com.abctech.crm.auth.dto.AuthResponse;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.user.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface AuthMapper {

    @Mapping(target = "roles", source = "roles", qualifiedByName = "rolesToNames")
    AuthResponse.UserInfo toUserInfo(User user);

    @Named("rolesToNames")
    default List<String> rolesToNames(Set<Role> roles) {
        if (roles == null) {
            return List.of();
        }
        return roles.stream()
                .map(Role::getName)
                .collect(Collectors.toList());
    }
}
