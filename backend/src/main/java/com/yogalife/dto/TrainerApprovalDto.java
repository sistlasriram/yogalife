package com.yogalife.dto;

public class TrainerApprovalDto {
    private Long id;
    private String username;
    private String fullName;
    private String email;
    private String specialization;
    private String certificationUrl;
    private String status; // APPROVED, PENDING, REJECTED

    public TrainerApprovalDto() {}

    public TrainerApprovalDto(Long id, String username, String fullName, String email, 
                              String specialization, String certificationUrl, String status) {
        this.id = id;
        this.username = username;
        this.fullName = fullName;
        this.email = email;
        this.specialization = specialization;
        this.certificationUrl = certificationUrl;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }

    public String getCertificationUrl() { return certificationUrl; }
    public void setCertificationUrl(String certificationUrl) { this.certificationUrl = certificationUrl; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
