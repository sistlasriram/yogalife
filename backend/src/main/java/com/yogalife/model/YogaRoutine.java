package com.yogalife.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
    name = "yoga_routines",
    indexes = {
        @Index(name = "idx_routine_goal", columnList = "targetGoal"),
        @Index(name = "idx_routine_ai", columnList = "isAiGenerated")
    }
)
public class YogaRoutine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 150)
    private String title;

    @Column(length = 2000)
    private String description;

    @NotBlank
    @Column(nullable = false, length = 50)
    private String targetGoal;

    @NotBlank
    @Column(nullable = false, length = 30)
    private String difficulty;

    @NotNull
    @Column(nullable = false)
    private Integer totalDurationMinutes;

    private Integer estimatedCalories;
    private Boolean isAiGenerated;
    private String creatorName;

    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "routine", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<RoutineStep> steps = new ArrayList<>();

    public YogaRoutine() {
        this.createdAt = LocalDateTime.now();
    }

    public YogaRoutine(String title, String description, String targetGoal, String difficulty, 
                       Integer totalDurationMinutes, Integer estimatedCalories, Boolean isAiGenerated, String creatorName) {
        this();
        this.title = title;
        this.description = description;
        this.targetGoal = targetGoal;
        this.difficulty = difficulty;
        this.totalDurationMinutes = totalDurationMinutes;
        this.estimatedCalories = estimatedCalories;
        this.isAiGenerated = isAiGenerated;
        this.creatorName = creatorName;
    }

    public void addStep(RoutineStep step) {
        steps.add(step);
        step.setRoutine(this);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getTargetGoal() { return targetGoal; }
    public void setTargetGoal(String targetGoal) { this.targetGoal = targetGoal; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getTotalDurationMinutes() { return totalDurationMinutes; }
    public void setTotalDurationMinutes(Integer totalDurationMinutes) { this.totalDurationMinutes = totalDurationMinutes; }

    public Integer getEstimatedCalories() { return estimatedCalories; }
    public void setEstimatedCalories(Integer estimatedCalories) { this.estimatedCalories = estimatedCalories; }

    public Boolean getIsAiGenerated() { return isAiGenerated; }
    public void setIsAiGenerated(Boolean isAiGenerated) { this.isAiGenerated = isAiGenerated; }

    public String getCreatorName() { return creatorName; }
    public void setCreatorName(String creatorName) { this.creatorName = creatorName; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public List<RoutineStep> getSteps() { return steps; }
    public void setSteps(List<RoutineStep> steps) { this.steps = steps; }
}
