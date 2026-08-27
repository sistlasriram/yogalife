package com.yogalife.dto;

import java.util.List;

public class AiChatResponse {
    private String reply;
    private String category;
    private List<String> recommendedAsanas;
    private List<String> wellnessTips;

    public AiChatResponse() {}

    public AiChatResponse(String reply, String category, List<String> recommendedAsanas, List<String> wellnessTips) {
        this.reply = reply;
        this.category = category;
        this.recommendedAsanas = recommendedAsanas;
        this.wellnessTips = wellnessTips;
    }

    public String getReply() { return reply; }
    public void setReply(String reply) { this.reply = reply; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public List<String> getRecommendedAsanas() { return recommendedAsanas; }
    public void setRecommendedAsanas(List<String> recommendedAsanas) { this.recommendedAsanas = recommendedAsanas; }

    public List<String> getWellnessTips() { return wellnessTips; }
    public void setWellnessTips(List<String> wellnessTips) { this.wellnessTips = wellnessTips; }
}
