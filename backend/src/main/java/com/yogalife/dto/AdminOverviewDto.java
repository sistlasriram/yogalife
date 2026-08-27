package com.yogalife.dto;

public class AdminOverviewDto {
    private Long totalUsers;
    private Long activeTrainers;
    private Long pendingTrainers;
    private Long totalBookings;
    private Double totalRevenueUsd;
    private Integer activeChallenges;

    public AdminOverviewDto() {}

    public AdminOverviewDto(Long totalUsers, Long activeTrainers, Long pendingTrainers, 
                            Long totalBookings, Double totalRevenueUsd, Integer activeChallenges) {
        this.totalUsers = totalUsers;
        this.activeTrainers = activeTrainers;
        this.pendingTrainers = pendingTrainers;
        this.totalBookings = totalBookings;
        this.totalRevenueUsd = totalRevenueUsd;
        this.activeChallenges = activeChallenges;
    }

    public Long getTotalUsers() { return totalUsers; }
    public void setTotalUsers(Long totalUsers) { this.totalUsers = totalUsers; }

    public Long getActiveTrainers() { return activeTrainers; }
    public void setActiveTrainers(Long activeTrainers) { this.activeTrainers = activeTrainers; }

    public Long getPendingTrainers() { return pendingTrainers; }
    public void setPendingTrainers(Long pendingTrainers) { this.pendingTrainers = pendingTrainers; }

    public Long getTotalBookings() { return totalBookings; }
    public void setTotalBookings(Long totalBookings) { this.totalBookings = totalBookings; }

    public Double getTotalRevenueUsd() { return totalRevenueUsd; }
    public void setTotalRevenueUsd(Double totalRevenueUsd) { this.totalRevenueUsd = totalRevenueUsd; }

    public Integer getActiveChallenges() { return activeChallenges; }
    public void setActiveChallenges(Integer activeChallenges) { this.activeChallenges = activeChallenges; }
}
