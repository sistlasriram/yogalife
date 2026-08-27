package com.yogalife.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_profiles")
public class UserProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    private String fullName;
    private String email;
    private String experienceLevel; // Beginner, Intermediate, Advanced
    private String primaryGoal; // Flexibility, Stress Relief, Weight Loss, Core Strength, Mindfulness
    private Integer dailyGoalMinutes;
    private Integer currentStreakDays;
    private Integer totalPracticeMinutes;
    private String avatarUrl;

    public UserProfile() {}

    public UserProfile(String username, String fullName, String email, String experienceLevel, 
                       String primaryGoal, Integer dailyGoalMinutes, Integer currentStreakDays, Integer totalPracticeMinutes, String avatarUrl) {
        this.username = username;
        this.fullName = fullName;
        this.email = email;
        this.experienceLevel = experienceLevel;
        this.primaryGoal = primaryGoal;
        this.dailyGoalMinutes = dailyGoalMinutes;
        this.currentStreakDays = currentStreakDays;
        this.totalPracticeMinutes = totalPracticeMinutes;
        this.avatarUrl = avatarUrl;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }

    public String getPrimaryGoal() { return primaryGoal; }
    public void setPrimaryGoal(String primaryGoal) { this.primaryGoal = primaryGoal; }

    public Integer getDailyGoalMinutes() { return dailyGoalMinutes; }
    public void setDailyGoalMinutes(Integer dailyGoalMinutes) { this.dailyGoalMinutes = dailyGoalMinutes; }

    public Integer getCurrentStreakDays() { return currentStreakDays; }
    public void setCurrentStreakDays(Integer currentStreakDays) { this.currentStreakDays = currentStreakDays; }

    public Integer getTotalPracticeMinutes() { return totalPracticeMinutes; }
    public void setTotalPracticeMinutes(Integer totalPracticeMinutes) { this.totalPracticeMinutes = totalPracticeMinutes; }

    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
}
