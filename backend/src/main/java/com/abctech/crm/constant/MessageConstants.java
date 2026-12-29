package com.abctech.crm.constant;

/**
 * Message keys for message.properties lookup.
 */
public final class MessageConstants {

    private MessageConstants() {
        // Utility class - no instantiation
    }

    // Common
    public static final String COMMON_SUCCESS = "common.success";
    public static final String COMMON_CREATED = "common.created";
    public static final String COMMON_UPDATED = "common.updated";
    public static final String COMMON_DELETED = "common.deleted";
    public static final String COMMON_NOT_FOUND = "common.not.found";
    public static final String COMMON_BAD_REQUEST = "common.bad.request";
    public static final String COMMON_UNAUTHORIZED = "common.unauthorized";
    public static final String COMMON_FORBIDDEN = "common.forbidden";
    public static final String COMMON_INTERNAL_ERROR = "common.internal.error";
    public static final String COMMON_VALIDATION_ERROR = "common.validation.error";

    // Auth
    public static final String AUTH_LOGIN_SUCCESS = "auth.login.success";
    public static final String AUTH_LOGOUT_SUCCESS = "auth.logout.success";
    public static final String AUTH_REGISTER_SUCCESS = "auth.register.success";
    public static final String AUTH_TOKEN_INVALID = "auth.token.invalid";
    public static final String AUTH_TOKEN_EXPIRED = "auth.token.expired";
    public static final String AUTH_CREDENTIALS_INVALID = "auth.credentials.invalid";
    public static final String AUTH_ACCOUNT_DISABLED = "auth.account.disabled";
    public static final String AUTH_ACCOUNT_LOCKED = "auth.account.locked";

    // User
    public static final String USER_NOT_FOUND = "user.not.found";
    public static final String USER_EMAIL_EXISTS = "user.email.exists";
    public static final String USER_USERNAME_EXISTS = "user.username.exists";
    public static final String USER_CREATED = "user.created";
    public static final String USER_UPDATED = "user.updated";
    public static final String USER_DELETED = "user.deleted";
    public static final String USER_PASSWORD_CHANGED = "user.password.changed";
    public static final String USER_PASSWORD_MISMATCH = "user.password.mismatch";

    // Customer
    public static final String CUSTOMER_NOT_FOUND = "customer.not.found";
    public static final String CUSTOMER_EMAIL_EXISTS = "customer.email.exists";
    public static final String CUSTOMER_CREATED = "customer.created";
    public static final String CUSTOMER_UPDATED = "customer.updated";
    public static final String CUSTOMER_DELETED = "customer.deleted";

    // Lead
    public static final String LEAD_NOT_FOUND = "lead.not.found";
    public static final String LEAD_CREATED = "lead.created";
    public static final String LEAD_UPDATED = "lead.updated";
    public static final String LEAD_DELETED = "lead.deleted";
    public static final String LEAD_CONVERTED = "lead.converted";

    // Opportunity
    public static final String OPPORTUNITY_NOT_FOUND = "opportunity.not.found";
    public static final String OPPORTUNITY_CREATED = "opportunity.created";
    public static final String OPPORTUNITY_UPDATED = "opportunity.updated";
    public static final String OPPORTUNITY_DELETED = "opportunity.deleted";

    // Quotation
    public static final String QUOTATION_NOT_FOUND = "quotation.not.found";
    public static final String QUOTATION_CREATED = "quotation.created";
    public static final String QUOTATION_UPDATED = "quotation.updated";
    public static final String QUOTATION_DELETED = "quotation.deleted";

    // Contract
    public static final String CONTRACT_NOT_FOUND = "contract.not.found";
    public static final String CONTRACT_CREATED = "contract.created";
    public static final String CONTRACT_UPDATED = "contract.updated";
    public static final String CONTRACT_DELETED = "contract.deleted";

    // Task
    public static final String TASK_NOT_FOUND = "task.not.found";
    public static final String TASK_CREATED = "task.created";
    public static final String TASK_UPDATED = "task.updated";
    public static final String TASK_DELETED = "task.deleted";

    // Activity
    public static final String ACTIVITY_NOT_FOUND = "activity.not.found";
    public static final String ACTIVITY_CREATED = "activity.created";

    // Upload
    public static final String UPLOAD_SUCCESS = "upload.success";
    public static final String UPLOAD_FAILED = "upload.failed";
    public static final String UPLOAD_FILE_TOO_LARGE = "upload.file.too.large";
    public static final String UPLOAD_FILE_TYPE_INVALID = "upload.file.type.invalid";
}
