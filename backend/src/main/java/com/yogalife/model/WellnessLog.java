package com.yogalife.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "wellness_logs",
    indexes = {
        @Index(name = "idx_log_user_date", columnList = "userId, logDate")
    }
)
public class WellnessLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(nullable = false)
    private Long userId;

    @NotNull
    @Column(nullable = false)
    private LocalDate logDate;

    @NotNull
    @Column(nullable = false)
    private Integer practiceMinutes;

    private Integer mindfulnessMinutes;
    private Integer caloriesBurned;
    private Double averagePostureAccuracy;
    private String moodRating;

    @Column(length = 2000)
    private String notes;

    private LocalDateTime createdAt;

    public WellnessLog() {
        this.logDate = LocalDate.now();
        this.createdAt = LocalDateTime.now();
    }

    public WellnessLog(Long userId, Integer practiceMinutes, Integer mindfulnessMinutes, 
                       Integer caloriesBurned, Double averagePostureAccuracy, String moodRating, String notes) {
        this();
        this.userId = userId;
        this.practiceMinutes = practiceMinutes;
        this.mindfulnessMinutes = mindfulnessMinutes;
        this.caloriesBurned = caloriesBurned;
        this.averagePostureAccuracy = averagePostureAccuracy;
        this.moodRating = moodRating;
        this.notes = notes;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public LocalDate getLogDate() { return logDate; }
    public void setLogDate(LocalDate logDate) { this.logDate = logDate; }

    public Integer getPracticeMinutes() { return practiceMinutes; }
    public void setPracticeMinutes(Integer practiceMinutes) { this.practiceMinutes = practiceMinutes; }

    public Integer getMindfulnessMinutes() { return mindfulnessMinutes; }
    public void setMindfulnessMinutes(Integer mindfulnessMinutes) { this.mindfulnessMinutes = mindfulnessMinutes; }

    public Integer getCaloriesBurned() { return caloriesBurned; }
    public void setCaloriesBurned(Integer caloriesBurned) { this.caloriesBurned = caloriesBurned; }

    public Double getAveragePostureAccuracy() { return averagePostureAccuracy; }
    public void setAveragePostureAccuracy(Double averagePostureAccuracy) { this.averagePostureAccuracy = averagePostureAccuracy; }

    public String getMoodRating() { return moodRating; }
    public void setMoodRating(String moodRating) { this.moodRating = moodRating; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
