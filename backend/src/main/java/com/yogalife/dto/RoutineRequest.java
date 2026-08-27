package com.yogalife.dto;

public class RoutineRequest {
    private String targetGoal; // Stress Relief, Flexibility, Morning Energy, Sleep Prep, Core Power
    private String difficulty; // Beginner, Intermediate, Advanced
    private Integer durationMinutes; // 10, 20, 30, 45
    private String focusArea; // Back, Shoulders, Hips, Full Body

    public RoutineRequest() {}

    public String getTargetGoal() { return targetGoal; }
    public void setTargetGoal(String targetGoal) { this.targetGoal = targetGoal; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }

    public String getFocusArea() { return focusArea; }
    public void setFocusArea(String focusArea) { this.focusArea = focusArea; }
}
