package com.abctech.crm.department.mapper;

import com.abctech.crm.department.dto.response.DepartmentResponse;
import com.abctech.crm.department.entity.Department;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

/**
 * MapStruct mapper for Department entity.
 */
@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface DepartmentMapper {

    @Mapping(target = "parent", expression = "java(mapParent(department.getParent()))")
    DepartmentResponse toResponse(Department department);

    default DepartmentResponse.ParentInfo mapParent(Department parent) {
        if (parent == null) return null;
        return DepartmentResponse.ParentInfo.builder()
                .id(parent.getId())
                .name(parent.getName())
                .build();
    }
}
