package com.yogalife.dto;

public class AiChatRequest {
    private String userMessage;
    private String category; // Sattvic Diet, Asana Technique, Mindful Living, General

    public AiChatRequest() {}

    public String getUserMessage() { return userMessage; }
    public void setUserMessage(String userMessage) { this.userMessage = userMessage; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}
