package com.yogalife.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(
    name = "asanas",
    indexes = {
        @Index(name = "idx_asana_code", columnList = "code"),
        @Index(name = "idx_asana_category", columnList = "category"),
        @Index(name = "idx_asana_difficulty", columnList = "difficulty")
    }
)
public class Asana {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 50)
    @Column(nullable = false, unique = true, length = 50)
    private String code;

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String englishName;

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String sanskritName;

    @NotBlank
    @Size(max = 50)
    @Column(nullable = false, length = 50)
    private String category;

    @NotBlank
    @Size(max = 30)
    @Column(nullable = false, length = 30)
    private String difficulty;

    @Column(length = 2000)
    private String description;

    @Column(length = 2000)
    private String benefits;

    @Column(length = 2000)
    private String alignmentCues;

    private String targetMuscles;
    private Integer defaultDurationSeconds;
    private Integer estimatedCalories;

    private String iconSvgKey;
    private String imageUrl;
    
    private Double targetHipAngle;
    private Double targetKneeAngle;
    private Double targetSpineAngle;

    public Asana() {}

    public Asana(String code, String englishName, String sanskritName, String category, String difficulty, 
                 String description, String benefits, String alignmentCues, String targetMuscles, 
                 Integer defaultDurationSeconds, Integer estimatedCalories, String iconSvgKey,
                 Double targetHipAngle, Double targetKneeAngle, Double targetSpineAngle) {
        this.code = code;
        this.englishName = englishName;
        this.sanskritName = sanskritName;
        this.category = category;
        this.difficulty = difficulty;
        this.description = description;
        this.benefits = benefits;
        this.alignmentCues = alignmentCues;
        this.targetMuscles = targetMuscles;
        this.defaultDurationSeconds = defaultDurationSeconds;
        this.estimatedCalories = estimatedCalories;
        this.iconSvgKey = iconSvgKey;
        this.targetHipAngle = targetHipAngle;
        this.targetKneeAngle = targetKneeAngle;
        this.targetSpineAngle = targetSpineAngle;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getEnglishName() { return englishName; }
    public void setEnglishName(String englishName) { this.englishName = englishName; }

    public String getSanskritName() { return sanskritName; }
    public void setSanskritName(String sanskritName) { this.sanskritName = sanskritName; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getBenefits() { return benefits; }
    public void setBenefits(String benefits) { this.benefits = benefits; }

    public String getAlignmentCues() { return alignmentCues; }
    public void setAlignmentCues(String alignmentCues) { this.alignmentCues = alignmentCues; }

    public String getTargetMuscles() { return targetMuscles; }
    public void setTargetMuscles(String targetMuscles) { this.targetMuscles = targetMuscles; }

    public Integer getDefaultDurationSeconds() { return defaultDurationSeconds; }
    public void setDefaultDurationSeconds(Integer defaultDurationSeconds) { this.defaultDurationSeconds = defaultDurationSeconds; }

    public Integer getEstimatedCalories() { return estimatedCalories; }
    public void setEstimatedCalories(Integer estimatedCalories) { this.estimatedCalories = estimatedCalories; }

    public String getIconSvgKey() { return iconSvgKey; }
    public void setIconSvgKey(String iconSvgKey) { this.iconSvgKey = iconSvgKey; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Double getTargetHipAngle() { return targetHipAngle; }
    public void setTargetHipAngle(Double targetHipAngle) { this.targetHipAngle = targetHipAngle; }

    public Double getTargetKneeAngle() { return targetKneeAngle; }
    public void setTargetKneeAngle(Double targetKneeAngle) { this.targetKneeAngle = targetKneeAngle; }

    public Double getTargetSpineAngle() { return targetSpineAngle; }
    public void setTargetSpineAngle(Double targetSpineAngle) { this.targetSpineAngle = targetSpineAngle; }
}
