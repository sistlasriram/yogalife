package com.yogalife.controller;

import com.yogalife.model.WellnessLog;
import com.yogalife.service.WellnessService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/wellness")
public class WellnessController {

    private final WellnessService wellnessService;

    public WellnessController(WellnessService wellnessService) {
        this.wellnessService = wellnessService;
    }

    @PostMapping("/logs")
    public ResponseEntity<WellnessLog> logSession(@RequestBody WellnessLog log) {
        return ResponseEntity.ok(wellnessService.logSession(log));
    }

    @GetMapping("/logs/user/{userId}")
    public ResponseEntity<List<WellnessLog>> getUserLogs(@PathVariable Long userId) {
        return ResponseEntity.ok(wellnessService.getUserLogs(userId));
    }
}
