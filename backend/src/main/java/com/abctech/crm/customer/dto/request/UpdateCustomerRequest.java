package com.abctech.crm.customer.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;
import com.abctech.crm.validation.ValidPhoneNumber;

/**
 * Request to update a Customer.
 */
@Data
public class UpdateCustomerRequest {

    @NotBlank(message = "Customer name is required")
    @Size(max = 255)
    private String name;

    @Email(message = "Invalid email format")
    @Size(max = 255)
    private String email;

    @Size(max = 20)
    @ValidPhoneNumber
    private String phone;

    @Size(max = 255)
    private String company;

    @Size(max = 500)
    private String address;

    @NotBlank(message = "Status is required")
    @Size(max = 50)
    private String status;

    @Size(max = 100)
    private String source;

    private Long ownerId;
}