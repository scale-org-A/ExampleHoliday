package com.abctech.crm.exception;

import com.abctech.crm.constant.ErrorCode;
import org.springframework.http.HttpStatus;

/**
 * Exception thrown when a duplicate/conflicting resource is detected.
 */
public class DuplicateResourceException extends BusinessException {

    public DuplicateResourceException(String message) {
        super(message, ErrorCode.CONFLICT, HttpStatus.CONFLICT);
    }

    public DuplicateResourceException(String resourceName, String fieldName, Object fieldValue) {
        super(resourceName + " already exists with " + fieldName + ": " + fieldValue,
                ErrorCode.CONFLICT, HttpStatus.CONFLICT);
    }
}
