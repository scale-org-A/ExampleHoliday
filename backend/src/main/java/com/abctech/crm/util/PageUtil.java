package com.abctech.crm.util;

import com.abctech.crm.constant.AppConstants;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public final class PageUtil {

    private PageUtil() {}

    public static Pageable createPageable(int page, int size, String sortBy, String sortDirection) {
        Sort sort = sortDirection.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        return PageRequest.of(page, size, sort);
    }

    public static Pageable createPageable(int page, int size) {
        return createPageable(page, size, AppConstants.DEFAULT_SORT_BY, AppConstants.DEFAULT_SORT_DIR);
    }
}
