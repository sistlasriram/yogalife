package com.yogalife.controller;

import com.yogalife.dto.StudentProgressDto;
import com.yogalife.model.ClassBooking;
import com.yogalife.model.TrainerReview;
import com.yogalife.model.YogaRoutine;
import com.yogalife.service.TrainerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/instructor")
public class InstructorController {

    private final TrainerService trainerService;

    public InstructorController(TrainerService trainerService) {
        this.trainerService = trainerService;
    }

    @PostMapping("/programs")
    public ResponseEntity<YogaRoutine> createProgram(@RequestBody YogaRoutine routine) {
        return ResponseEntity.ok(trainerService.createProgram(routine));
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<ClassBooking>> getBookings(@RequestParam(defaultValue = "Elena Rostova") String instructorName) {
        return ResponseEntity.ok(trainerService.getBookingsForInstructor(instructorName));
    }

    @GetMapping("/students/progress")
    public ResponseEntity<List<StudentProgressDto>> getStudentsProgress() {
        return ResponseEntity.ok(trainerService.getStudentsProgress());
    }

    @GetMapping("/reviews")
    public ResponseEntity<List<TrainerReview>> getReviews(@RequestParam(defaultValue = "Elena Rostova") String instructorName) {
        return ResponseEntity.ok(trainerService.getReviews(instructorName));
    }

    @PostMapping("/reviews/{id}/respond")
    public ResponseEntity<TrainerReview> respondToReview(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String responseText = body.get("response");
        return ResponseEntity.ok(trainerService.respondToReview(id, responseText));
    }
}
