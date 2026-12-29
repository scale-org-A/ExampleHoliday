package com.abctech.crm.payment.mapper;

import com.abctech.crm.payment.dto.response.PaymentResponse;
import com.abctech.crm.payment.entity.Payment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

/**
 * MapStruct mapper for Payment entities.
 */
@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface PaymentMapper {

    @Mapping(target = "contractId", source = "contract.id")
    @Mapping(target = "contractNumber", source = "contract.contractNumber")
    PaymentResponse toResponse(Payment payment);
}
