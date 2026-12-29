package com.abctech.crm.customer.dto;

import com.abctech.crm.constant.AppConstants;
import com.abctech.crm.customer.entity.CustomerStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerSearchRequest {

    private String keyword;
    private CustomerStatus status;
    private Long assignedToId;

    @Builder.Default
    private int page = AppConstants.DEFAULT_PAGE_NUMBER;

    @Builder.Default
    private int size = AppConstants.DEFAULT_PAGE_SIZE;

    @Builder.Default
    private String sortBy = AppConstants.DEFAULT_SORT_BY;

    @Builder.Default
    private String sortDirection = AppConstants.DEFAULT_SORT_DIR;
}
