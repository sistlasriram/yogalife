package com.yogalife.service;

import com.yogalife.dto.StudentProgressDto;
import com.yogalife.model.*;
import com.yogalife.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainerService {

    private final YogaRoutineRepository routineRepository;
    private final ClassBookingRepository bookingRepository;
    private final TrainerReviewRepository reviewRepository;
    private final UserProfileRepository userProfileRepository;

    public TrainerService(YogaRoutineRepository routineRepository,
                          ClassBookingRepository bookingRepository,
                          TrainerReviewRepository reviewRepository,
                          UserProfileRepository userProfileRepository) {
        this.routineRepository = routineRepository;
        this.bookingRepository = bookingRepository;
        this.reviewRepository = reviewRepository;
        this.userProfileRepository = userProfileRepository;
    }

    public YogaRoutine createProgram(YogaRoutine routine) {
        return routineRepository.save(routine);
    }

    public List<ClassBooking> getBookingsForInstructor(String instructorName) {
        return bookingRepository.findAll().stream()
                .filter(b -> b.getInstructorName() != null && b.getInstructorName().equalsIgnoreCase(instructorName))
                .toList();
    }

    public List<StudentProgressDto> getStudentsProgress() {
        return List.of(
            new StudentProgressDto(1L, "Aria Montgomery", "aria.yogi@yogalife.com", "Intermediate", 7, 380, 94.2, "2026-08-27"),
            new StudentProgressDto(2L, "Liam Chen", "liam.chen@yogalife.com", "Beginner", 4, 190, 89.5, "2026-08-26"),
            new StudentProgressDto(3L, "Sophia Patel", "sophia.p@yogalife.com", "Advanced", 12, 620, 96.8, "2026-08-27")
        );
    }

    public List<TrainerReview> getReviews(String instructorName) {
        List<TrainerReview> reviews = reviewRepository.findByInstructorNameIgnoreCase(instructorName);
        if (reviews.isEmpty()) {
            return List.of(
                new TrainerReview("Elena Rostova", "Aria Montgomery", 5, "Elena's Yin Yoga session was transformative! The sound bath acoustics helped me drop into deep meditation.", "Thank you so much Aria! Namaste!"),
                new TrainerReview("Elena Rostova", "Liam Chen", 5, "Clear cues and fantastic posture corrections.", null)
            );
        }
        return reviews;
    }

    public TrainerReview respondToReview(Long reviewId, String response) {
        return reviewRepository.findById(reviewId).map(r -> {
            r.setTrainerResponse(response);
            return reviewRepository.save(r);
        }).orElseGet(() -> {
            TrainerReview r = new TrainerReview("Elena Rostova", "Liam Chen", 5, "Great instruction!", response);
            return reviewRepository.save(r);
        });
    }
}
