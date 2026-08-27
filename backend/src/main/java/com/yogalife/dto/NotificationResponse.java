package com.yogalife.dto;

import java.time.LocalDateTime;

public class NotificationResponse {
    private String notificationId;
    private String status; // SENT, DELIVERED, QUEUED
    private String channel;
    private String recipient;
    private String message;
    private LocalDateTime timestamp;

    public NotificationResponse() {}

    public NotificationResponse(String notificationId, String status, String channel, String recipient, String message) {
        this.notificationId = notificationId;
        this.status = status;
        this.channel = channel;
        this.recipient = recipient;
        this.message = message;
        this.timestamp = LocalDateTime.now();
    }

    public String getNotificationId() { return notificationId; }
    public void setNotificationId(String notificationId) { this.notificationId = notificationId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getChannel() { return channel; }
    public void setChannel(String channel) { this.channel = channel; }

    public String getRecipient() { return recipient; }
    public void setRecipient(String recipient) { this.recipient = recipient; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
