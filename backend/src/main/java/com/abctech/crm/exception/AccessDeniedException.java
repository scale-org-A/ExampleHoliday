package com.abctech.crm.exception;

import com.abctech.crm.constant.ErrorCode;
import org.springframework.http.HttpStatus;

/**
 * Exception thrown when access is forbidden (insufficient permissions).
 */
public class AccessDeniedException extends BusinessException {

    public AccessDeniedException(String message) {
        super(message, ErrorCode.ACCESS_DENIED, HttpStatus.FORBIDDEN);
    }

    public AccessDeniedException() {
        super("Access denied. You do not have permission to perform this action.",
                ErrorCode.ACCESS_DENIED, HttpStatus.FORBIDDEN);
    }
}
