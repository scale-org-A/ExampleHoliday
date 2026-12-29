package com.abctech.crm.contact.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

/**
 * Request to create a Contact.
 */
@Data
public class CreateContactRequest {

    @NotNull(message = "Customer ID is required")
    private Long customerId;

    @NotBlank(message = "First name is required")
    @Size(max = 100)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(max = 100)
    private String lastName;

    @Email(message = "Invalid email format")
    @Size(max = 150)
    private String email;

    @Size(max = 20)
    private String phone;

    @Size(max = 100)
    private String jobTitle;

    @Size(max = 100)
    private String department;

    private String notes;
}
