package com.yogalife.controller;

import com.yogalife.model.YogaRoutine;
import com.yogalife.repository.YogaRoutineRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/routines")
public class RoutineController {

    private final YogaRoutineRepository routineRepository;

    public RoutineController(YogaRoutineRepository routineRepository) {
        this.routineRepository = routineRepository;
    }

    @GetMapping
    public ResponseEntity<List<YogaRoutine>> getAllRoutines(
            @RequestParam(required = false) String targetGoal,
            @RequestParam(required = false) Boolean isAiGenerated) {
        if (targetGoal != null && !targetGoal.isBlank()) {
            return ResponseEntity.ok(routineRepository.findByTargetGoalIgnoreCase(targetGoal));
        }
        if (isAiGenerated != null) {
            return ResponseEntity.ok(routineRepository.findByIsAiGenerated(isAiGenerated));
        }
        return ResponseEntity.ok(routineRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<YogaRoutine> getRoutineById(@PathVariable Long id) {
        return routineRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
