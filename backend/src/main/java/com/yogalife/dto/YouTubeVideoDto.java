package com.yogalife.dto;

public class YouTubeVideoDto {
    private String videoId;
    private String title;
    private String channelTitle;
    private String description;
    private String thumbnailUrl;
    private String category;
    private String duration;
    private String embedUrl;

    public YouTubeVideoDto() {}

    public YouTubeVideoDto(String videoId, String title, String channelTitle, String description, 
                           String thumbnailUrl, String category, String duration) {
        this.videoId = videoId;
        this.title = title;
        this.channelTitle = channelTitle;
        this.description = description;
        this.thumbnailUrl = thumbnailUrl;
        this.category = category;
        this.duration = duration;
        this.embedUrl = "https://www.youtube.com/embed/" + videoId;
    }

    public String getVideoId() { return videoId; }
    public void setVideoId(String videoId) { this.videoId = videoId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getChannelTitle() { return channelTitle; }
    public void setChannelTitle(String channelTitle) { this.channelTitle = channelTitle; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getThumbnailUrl() { return thumbnailUrl; }
    public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getEmbedUrl() { return embedUrl; }
    public void setEmbedUrl(String embedUrl) { this.embedUrl = embedUrl; }
}
