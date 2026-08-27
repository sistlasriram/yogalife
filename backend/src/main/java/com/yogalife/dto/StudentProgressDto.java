package com.yogalife.dto;

public class StudentProgressDto {
    private Long id;
    private String studentName;
    private String email;
    private String experienceLevel;
    private Integer streakDays;
    private Integer practiceMinutes;
    private Double averagePostureScore;
    private String lastActiveDate;

    public StudentProgressDto() {}

    public StudentProgressDto(Long id, String studentName, String email, String experienceLevel, 
                              Integer streakDays, Integer practiceMinutes, Double averagePostureScore, String lastActiveDate) {
        this.id = id;
        this.studentName = studentName;
        this.email = email;
        this.experienceLevel = experienceLevel;
        this.streakDays = streakDays;
        this.practiceMinutes = practiceMinutes;
        this.averagePostureScore = averagePostureScore;
        this.lastActiveDate = lastActiveDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public Integer getStreakDays() { return streakDays; }
    public void setStreakDays(Integer streakDays) { this.streakDays = streakDays; }

    public Integer getPracticeMinutes() { return practiceMinutes; }
    public void setPracticeMinutes(Integer practiceMinutes) { this.practiceMinutes = practiceMinutes; }

    public Double getAveragePostureScore() { return averagePostureScore; }
    public void setAveragePostureScore(Double averagePostureScore) { this.averagePostureScore = averagePostureScore; }

    public String getLastActiveDate() { return lastActiveDate; }
    public void setLastActiveDate(String lastActiveDate) { this.lastActiveDate = lastActiveDate; }
}
