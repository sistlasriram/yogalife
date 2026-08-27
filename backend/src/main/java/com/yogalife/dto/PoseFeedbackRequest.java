package com.yogalife.dto;

public class PoseFeedbackRequest {
    private String asanaCode;
    private Double currentHipAngle;
    private Double currentKneeAngle;
    private Double currentSpineAngle;
    private String userExperienceLevel;

    public PoseFeedbackRequest() {}

    public String getAsanaCode() { return asanaCode; }
    public void setAsanaCode(String asanaCode) { this.asanaCode = asanaCode; }

    public Double getCurrentHipAngle() { return currentHipAngle; }
    public void setCurrentHipAngle(Double currentHipAngle) { this.currentHipAngle = currentHipAngle; }

    public Double getCurrentKneeAngle() { return currentKneeAngle; }
    public void setCurrentKneeAngle(Double currentKneeAngle) { this.currentKneeAngle = currentKneeAngle; }

    public Double getCurrentSpineAngle() { return currentSpineAngle; }
    public void setCurrentSpineAngle(Double currentSpineAngle) { this.currentSpineAngle = currentSpineAngle; }

    public String getUserExperienceLevel() { return userExperienceLevel; }
    public void setUserExperienceLevel(String userExperienceLevel) { this.userExperienceLevel = userExperienceLevel; }
}
