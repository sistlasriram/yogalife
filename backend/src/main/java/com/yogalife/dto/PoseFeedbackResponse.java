package com.yogalife.dto;

import java.util.List;

public class PoseFeedbackResponse {
    private Double accuracyScore; // 0.0 to 100.0
    private String statusLabel; // Perfect, Great Alignment, Adjust Hip, Straighten Spine, etc.
    private List<String> correctionCues;
    private String audioInstruction;
    private Boolean isPoseHeldCorrectly;

    public PoseFeedbackResponse() {}

    public PoseFeedbackResponse(Double accuracyScore, String statusLabel, List<String> correctionCues, String audioInstruction, Boolean isPoseHeldCorrectly) {
        this.accuracyScore = accuracyScore;
        this.statusLabel = statusLabel;
        this.correctionCues = correctionCues;
        this.audioInstruction = audioInstruction;
        this.isPoseHeldCorrectly = isPoseHeldCorrectly;
    }

    public Double getAccuracyScore() { return accuracyScore; }
    public void setAccuracyScore(Double accuracyScore) { this.accuracyScore = accuracyScore; }

    public String getStatusLabel() { return statusLabel; }
    public void setStatusLabel(String statusLabel) { this.statusLabel = statusLabel; }

    public List<String> getCorrectionCues() { return correctionCues; }
    public void setCorrectionCues(List<String> correctionCues) { this.correctionCues = correctionCues; }

    public String getAudioInstruction() { return audioInstruction; }
    public void setAudioInstruction(String audioInstruction) { this.audioInstruction = audioInstruction; }

    public Boolean getIsPoseHeldCorrectly() { return isPoseHeldCorrectly; }
    public void setIsPoseHeldCorrectly(Boolean isPoseHeldCorrectly) { this.isPoseHeldCorrectly = isPoseHeldCorrectly; }
}
