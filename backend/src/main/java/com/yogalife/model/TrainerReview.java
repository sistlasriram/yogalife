package com.yogalife.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "trainer_reviews")
public class TrainerReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String instructorName;
    private String studentName;
    private Integer rating; // 1 to 5 stars
    
    @Column(length = 1000)
    private String comment;

    @Column(length = 1000)
    private String trainerResponse;

    private LocalDateTime createdAt;

    public TrainerReview() {
        this.createdAt = LocalDateTime.now();
    }

    public TrainerReview(String instructorName, String studentName, Integer rating, String comment, String trainerResponse) {
        this();
        this.instructorName = instructorName;
        this.studentName = studentName;
        this.rating = rating;
        this.comment = comment;
        this.trainerResponse = trainerResponse;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getInstructorName() { return instructorName; }
    public void setInstructorName(String instructorName) { this.instructorName = instructorName; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public String getTrainerResponse() { return trainerResponse; }
    public void setTrainerResponse(String trainerResponse) { this.trainerResponse = trainerResponse; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
