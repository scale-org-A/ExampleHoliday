package com.abctech.crm.notification.service.impl;

import com.abctech.crm.notification.service.OneSignalService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Service
public class OneSignalServiceImpl implements OneSignalService {

    @Value("${app.onesignal.app-id:onesignal-crm-app-id}")
    private String appId;

    @Value("${app.onesignal.api-key:onesignal-crm-api-key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public boolean sendPushNotification(String title, String message, String externalUserId) {
        try {
            String url = "https://onesignal.com/api/v1/notifications";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Basic " + apiKey);

            Map<String, Object> body = new HashMap<>();
            body.put("app_id", appId);
            body.put("include_external_user_ids", new String[]{externalUserId});
            
            Map<String, String> headings = new HashMap<>();
            headings.put("en", title);
            body.put("headings", headings);

            Map<String, String> contents = new HashMap<>();
            contents.put("en", message);
            body.put("contents", contents);

            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(body, headers);
            ResponseEntity<String> response = restTemplate.postForEntity(url, requestEntity, String.class);

            log.info("OneSignal push notification sent status: {}", response.getStatusCode());
            return response.getStatusCode().is2xxSuccessful();
        } catch (Exception e) {
            log.warn("OneSignal push notification failed: {}", e.getMessage());
            return false;
        }
    }
}
