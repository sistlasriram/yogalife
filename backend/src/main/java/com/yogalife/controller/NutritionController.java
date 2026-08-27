package com.yogalife.controller;

import com.yogalife.model.WellnessLog;
import com.yogalife.repository.WellnessLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/nutrition")
@CrossOrigin(origins = "*")
public class NutritionController {

    @Autowired
    private WellnessLogRepository wellnessLogRepository;

    @PostMapping("/water")
    public ResponseEntity<Map<String, Object>> logWater(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.getOrDefault("userId", 1).toString());
        Integer count = Integer.valueOf(payload.getOrDefault("count", 1).toString());

        Map<String, Object> response = new HashMap<>();
        response.put("userId", userId);
        response.put("loggedGlasses", count);
        response.put("targetGlasses", 8);
        response.put("status", "Hydration target recorded");
        response.put("hydratedLiters", count * 0.25);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/meal")
    public ResponseEntity<Map<String, Object>> logMeal(@RequestBody Map<String, Object> payload) {
        String mealName = (String) payload.getOrDefault("mealName", "Sattvic Bowl");
        Integer calories = Integer.valueOf(payload.getOrDefault("calories", 350).toString());

        Map<String, Object> response = new HashMap<>();
        response.put("mealName", mealName);
        response.put("calories", calories);
        response.put("loggedAt", LocalDate.now().toString());
        response.put("pranaRating", "High Sattvic Energy");
        return ResponseEntity.ok(response);
    }
}
