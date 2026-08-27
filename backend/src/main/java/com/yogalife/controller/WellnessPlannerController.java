package com.yogalife.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/v1/planner")
@CrossOrigin(origins = "*")
public class WellnessPlannerController {

    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> generatePlan(@RequestBody Map<String, Object> preferences) {
        String experience = (String) preferences.getOrDefault("experienceLevel", "Beginner");
        String goal = (String) preferences.getOrDefault("goal", "Stress Relief");
        Integer duration = (Integer) preferences.getOrDefault("durationMinutes", 20);

        List<Map<String, String>> dailyPlan = new ArrayList<>();

        Map<String, String> morningYoga = new HashMap<>();
        morningYoga.put("time", "07:00 AM");
        morningYoga.put("title", experience.equals("Beginner") ? "Gentle Sun Salutation A" : "Dynamic Vinyasa Flow");
        morningYoga.put("type", "Yoga");
        morningYoga.put("duration", duration + " mins");
        morningYoga.put("focus", goal);
        dailyPlan.add(morningYoga);

        Map<String, String> pranayama = new HashMap<>();
        pranayama.put("time", "12:30 PM");
        pranayama.put("title", "Nadi Shodhana (Alternate Nostril Breathing)");
        pranayama.put("type", "Breathwork");
        pranayama.put("duration", "10 mins");
        pranayama.put("focus", "Nervous System Balance");
        dailyPlan.add(pranayama);

        Map<String, String> eveningRest = new HashMap<>();
        eveningRest.put("time", "08:30 PM");
        eveningRest.put("title", "Yin Yoga & Guided Yoga Nidra");
        eveningRest.put("type", "Meditation & Rest");
        eveningRest.put("duration", "15 mins");
        eveningRest.put("focus", "Deep Recovery & Sleep");
        dailyPlan.add(eveningRest);

        Map<String, Object> response = new HashMap<>();
        response.put("planTitle", "Personalized Daily Plan (" + goal + ")");
        response.put("experienceLevel", experience);
        response.put("targetMinutes", duration + 25);
        response.put("schedule", dailyPlan);
        response.put("hydrationGoal", "8 Glasses (2.0 Liters)");
        response.put("sattvicNutritionSuggestion", "Kitchari with Fresh Organic Ghee & Steamed Leafy Greens");

        return ResponseEntity.ok(response);
    }
}
