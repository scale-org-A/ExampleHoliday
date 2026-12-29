package com.abctech.crm.util;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import static com.abctech.crm.constant.AppConstants.*;

/**
 * Pagination utility methods.
 */
@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class PaginationUtils {

    /**
     * Build a Pageable from raw request parameters with defaults.
     */
    public static Pageable buildPageable(Integer page, Integer size, String sortBy, String sortDir) {
        int pageNumber = (page != null && page >= 0) ? page : DEFAULT_PAGE_NUMBER;
        int pageSize = (size != null && size > 0) ? Math.min(size, MAX_PAGE_SIZE) : DEFAULT_PAGE_SIZE;
        String sortField = (sortBy != null && !sortBy.isBlank()) ? sortBy : DEFAULT_SORT_BY;
        String direction = (sortDir != null && sortDir.equalsIgnoreCase("asc")) ? "asc" : "desc";

        Sort sort = direction.equalsIgnoreCase(Sort.Direction.DESC.name())
                ? Sort.by(sortField).descending()
                : Sort.by(sortField).ascending();

        return PageRequest.of(pageNumber, pageSize, sort);
    }

    /**
     * Build a default Pageable.
     */
    public static Pageable buildDefaultPageable() {
        return buildPageable(null, null, null, null);
    }
}
