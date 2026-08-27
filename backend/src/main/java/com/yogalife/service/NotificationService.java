package com.yogalife.service;

import com.yogalife.dto.NotificationRequest;
import com.yogalife.dto.NotificationResponse;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class NotificationService {

    public NotificationResponse sendNotification(NotificationRequest req) {
        String notifId = "ntf_" + UUID.randomUUID().toString().substring(0, 8);
        String channel = req.getChannel() != null ? req.getChannel() : "EMAIL";
        String recipient = req.getRecipientEmail() != null ? req.getRecipientEmail() : "aria.yogi@yogalife.com";

        return new NotificationResponse(
            notifId,
            "DELIVERED",
            channel,
            recipient,
            "Notification successfully dispatched: " + (req.getTitle() != null ? req.getTitle() : "YogaLife Alert")
        );
    }
}
