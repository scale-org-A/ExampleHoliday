package com.abctech.crm.ticket.mapper;

import com.abctech.crm.ticket.dto.response.TicketResponse;
import com.abctech.crm.ticket.entity.Ticket;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

/**
 * MapStruct mapper for Ticket entities.
 */
@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface TicketMapper {

    @Mapping(target = "customerId", source = "customer.id")
    @Mapping(target = "customerName", source = "customer.name")
    @Mapping(target = "contactId", source = "contact.id")
    @Mapping(target = "contactName", expression = "java(ticket.getContact() != null ? ticket.getContact().getFullName() : null)")
    @Mapping(target = "assignedToId", source = "assignedTo.id")
    @Mapping(target = "assignedToName", expression = "java(ticket.getAssignedTo() != null ? ticket.getAssignedTo().getFullName() : null)")
    TicketResponse toResponse(Ticket ticket);
}
