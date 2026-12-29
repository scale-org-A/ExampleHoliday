package com.abctech.crm.task.mapper;

import com.abctech.crm.task.entity.Task;
import com.abctech.crm.task.dto.response.TaskResponse;
import com.abctech.crm.user.entity.User;
import org.mapstruct.*;

@Mapper(
    config = com.abctech.crm.mapper.MapperConfig.class,
    uses = {com.abctech.crm.customer.mapper.CustomerMapper.class, com.abctech.crm.lead.mapper.LeadMapper.class}
)
public interface TaskMapper {

    @Mapping(target = "assignedTo", expression = "java(mapAssigned(task.getAssignedTo()))")
    @Mapping(target = "contract", expression = "java(mapContract(task.getContract()))")
    @Mapping(target = "ticket", expression = "java(mapTicket(task.getTicket()))")
    TaskResponse toResponse(Task task);

    default TaskResponse.ContractInfo mapContract(com.abctech.crm.contract.entity.Contract contract) {
        if (contract == null) return null;
        return TaskResponse.ContractInfo.builder()
                .id(contract.getId())
                .contractNumber(contract.getContractNumber())
                .build();
    }

    default TaskResponse.TicketInfo mapTicket(com.abctech.crm.ticket.entity.Ticket ticket) {
        if (ticket == null) return null;
        return TaskResponse.TicketInfo.builder()
                .id(ticket.getId())
                .ticketNumber(ticket.getTicketNumber())
                .build();
    }

    default TaskResponse.AssignedUser mapAssigned(User user) {
        if (user == null) return null;
        return TaskResponse.AssignedUser.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFullName())
                .build();
    }
}