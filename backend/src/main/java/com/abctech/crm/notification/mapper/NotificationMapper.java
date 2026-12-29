package com.abctech.crm.notification.mapper;

import com.abctech.crm.notification.entity.Notification;
import com.abctech.crm.notification.dto.response.NotificationResponse;
import org.mapstruct.*;

@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface NotificationMapper {

    @Mapping(target = "userId", source = "user.id")
    NotificationResponse toResponse(Notification notification);
}