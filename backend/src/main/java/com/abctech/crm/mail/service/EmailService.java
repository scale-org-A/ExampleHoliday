package com.abctech.crm.mail.service;

/**
 * Service interface for sending emails.
 */
public interface EmailService {

    void sendSimpleMessage(String to, String subject, String text);

    void sendHtmlMessage(String to, String subject, String htmlBody);
}
