package com.yogalife.controller;

import com.yogalife.dto.NotificationRequest;
import com.yogalife.dto.NotificationResponse;
import com.yogalife.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @PostMapping("/send")
    public ResponseEntity<NotificationResponse> sendNotification(@RequestBody NotificationRequest req) {
        return ResponseEntity.ok(notificationService.sendNotification(req));
    }
}
