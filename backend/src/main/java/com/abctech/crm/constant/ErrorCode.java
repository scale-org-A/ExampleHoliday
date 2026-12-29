package com.abctech.crm.constant;

/**
 * Error codes for standardized error handling.
 */
public final class ErrorCode {

    private ErrorCode() {
        // Utility class - no instantiation
    }

    // Generic Errors (E0xxx)
    public static final String INTERNAL_SERVER_ERROR = "E0001";
    public static final String VALIDATION_FAILED = "E0002";
    public static final String BAD_REQUEST = "E0003";
    public static final String NOT_FOUND = "E0004";
    public static final String CONFLICT = "E0005";
    public static final String METHOD_NOT_ALLOWED = "E0006";
    public static final String UNSUPPORTED_MEDIA_TYPE = "E0007";

    // Authentication Errors (E1xxx)
    public static final String UNAUTHORIZED = "E1001";
    public static final String TOKEN_EXPIRED = "E1002";
    public static final String TOKEN_INVALID = "E1003";
    public static final String INVALID_CREDENTIALS = "E1004";
    public static final String ACCOUNT_DISABLED = "E1005";
    public static final String ACCOUNT_LOCKED = "E1006";
    public static final String REFRESH_TOKEN_INVALID = "E1007";
    public static final String TOKEN_NOT_FOUND = "E1008";

    // Authorization Errors (E2xxx)
    public static final String ACCESS_DENIED = "E2001";
    public static final String INSUFFICIENT_PERMISSIONS = "E2002";

    // User Errors (E3xxx)
    public static final String USER_NOT_FOUND = "E3001";
    public static final String USER_EMAIL_EXISTS = "E3002";
    public static final String USER_USERNAME_EXISTS = "E3003";
    public static final String USER_PASSWORD_MISMATCH = "E3004";

    // Role Errors (E4xxx)
    public static final String ROLE_NOT_FOUND = "E4001";
    public static final String ROLE_NAME_EXISTS = "E4002";

    // Customer Errors (E5xxx)
    public static final String CUSTOMER_NOT_FOUND = "E5001";
    public static final String CUSTOMER_EMAIL_EXISTS = "E5002";

    // Lead Errors (E6xxx)
    public static final String LEAD_NOT_FOUND = "E6001";
    public static final String LEAD_ALREADY_CONVERTED = "E6002";

    // Opportunity Errors (E7xxx)
    public static final String OPPORTUNITY_NOT_FOUND = "E7001";

    // Quotation Errors (E8xxx)
    public static final String QUOTATION_NOT_FOUND = "E8001";
    public static final String QUOTATION_ALREADY_SENT = "E8002";

    // Contract Errors (E9xxx)
    public static final String CONTRACT_NOT_FOUND = "E9001";
    public static final String CONTRACT_ALREADY_SIGNED = "E9002";

    // Task Errors (E10xxx)
    public static final String TASK_NOT_FOUND = "E10001";

    // Activity Errors (E11xxx)
    public static final String ACTIVITY_NOT_FOUND = "E11001";

    // Upload Errors (E12xxx)
    public static final String FILE_TOO_LARGE = "E12001";
    public static final String FILE_TYPE_INVALID = "E12002";
    public static final String FILE_UPLOAD_FAILED = "E12003";
    public static final String FILE_NOT_FOUND = "E12004";

    // Notification Errors (E13xxx)
    public static final String NOTIFICATION_NOT_FOUND = "E13001";
}
