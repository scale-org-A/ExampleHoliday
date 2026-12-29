package com.abctech.crm.quotation.mapper;

import com.abctech.crm.quotation.dto.response.QuotationItemResponse;
import com.abctech.crm.quotation.entity.QuotationItem;
import org.mapstruct.Mapper;

@Mapper(config = com.abctech.crm.mapper.MapperConfig.class)
public interface QuotationItemMapper {

    QuotationItemResponse toResponse(QuotationItem item);
}
