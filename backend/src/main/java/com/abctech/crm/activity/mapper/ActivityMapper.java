package com.abctech.crm.activity.mapper;

import com.abctech.crm.activity.entity.Activity;
import com.abctech.crm.activity.dto.response.ActivityResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

@Mapper(
    config = com.abctech.crm.mapper.MapperConfig.class,
    uses = {com.abctech.crm.customer.mapper.CustomerMapper.class, com.abctech.crm.lead.mapper.LeadMapper.class}
)
public interface ActivityMapper {

    @Mapping(target = "user", expression = "java(mapUser(activity.getUser()))")
    ActivityResponse toResponse(Activity activity);

    default ActivityResponse.ActivityUser mapUser(User user) {
        if (user == null) return null;
        return ActivityResponse.ActivityUser.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFullName())
                .build();
    }
}