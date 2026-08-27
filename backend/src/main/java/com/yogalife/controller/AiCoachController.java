package com.yogalife.controller;

import com.yogalife.dto.*;
import com.yogalife.model.YogaRoutine;
import com.yogalife.service.AiCoachService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ai-coach")
public class AiCoachController {

    private final AiCoachService aiCoachService;

    public AiCoachController(AiCoachService aiCoachService) {
        this.aiCoachService = aiCoachService;
    }

    @PostMapping("/evaluate-pose")
    public ResponseEntity<PoseFeedbackResponse> evaluatePose(@RequestBody PoseFeedbackRequest req) {
        return ResponseEntity.ok(aiCoachService.evaluatePose(req));
    }

    @PostMapping("/generate-routine")
    public ResponseEntity<YogaRoutine> generateRoutine(@RequestBody RoutineRequest req) {
        return ResponseEntity.ok(aiCoachService.generateCustomRoutine(req));
    }

    @PostMapping("/chat")
    public ResponseEntity<AiChatResponse> chat(@RequestBody AiChatRequest req) {
        return ResponseEntity.ok(aiCoachService.handleWellnessChat(req));
    }
}
