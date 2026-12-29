package com.abctech.crm.lead.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import com.abctech.crm.validation.ValidPhoneNumber;

/**
 * Request to update a Lead.
 */
@Data
public class UpdateLeadRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    @Size(max = 100)
    private String firstName;

    @Size(max = 100)
    private String lastName;

    @Email(message = "Invalid email format")
    @Size(max = 255)
    private String email;

    @Size(max = 20)
    @ValidPhoneNumber
    private String phone;

    @Size(max = 255)
    private String company;

    @NotBlank(message = "Status is required")
    @Size(max = 50)
    private String status;

    @Size(max = 100)
    private String source;

    private Long ownerId;

    private Long campaignId;
}