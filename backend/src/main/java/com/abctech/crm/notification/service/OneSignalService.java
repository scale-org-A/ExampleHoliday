package com.abctech.crm.notification.service;

public interface OneSignalService {
    boolean sendPushNotification(String title, String message, String externalUserId);
}
