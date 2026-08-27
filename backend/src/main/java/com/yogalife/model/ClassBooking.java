package com.yogalife.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "class_bookings",
    indexes = {
        @Index(name = "idx_booking_user", columnList = "userId"),
        @Index(name = "idx_booking_status", columnList = "status")
    }
)
public class ClassBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(nullable = false)
    private Long userId;

    @NotBlank
    @Column(nullable = false, length = 150)
    private String className;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String instructorName;

    @NotBlank
    @Column(nullable = false, length = 50)
    private String classType;

    @NotBlank
    @Column(nullable = false, length = 100)
    private String scheduleTime;

    @NotNull
    @Column(nullable = false)
    private Integer durationMinutes;

    @NotNull
    @Column(nullable = false)
    private Double price;

    @Column(length = 30)
    private String status;

    @Column(length = 500)
    private String joinUrl;

    private LocalDateTime bookedAt;

    public ClassBooking() {
        this.bookedAt = LocalDateTime.now();
        this.status = "CONFIRMED";
    }

    public ClassBooking(Long userId, String className, String instructorName, String classType, 
                        String scheduleTime, Integer durationMinutes, Double price, String joinUrl) {
        this();
        this.userId = userId;
        this.className = className;
        this.instructorName = instructorName;
        this.classType = classType;
        this.scheduleTime = scheduleTime;
        this.durationMinutes = durationMinutes;
        this.price = price;
        this.joinUrl = joinUrl;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }

    public String getInstructorName() { return instructorName; }
    public void setInstructorName(String instructorName) { this.instructorName = instructorName; }

    public String getClassType() { return classType; }
    public void setClassType(String classType) { this.classType = classType; }

    public String getScheduleTime() { return scheduleTime; }
    public void setScheduleTime(String scheduleTime) { this.scheduleTime = scheduleTime; }

    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getJoinUrl() { return joinUrl; }
    public void setJoinUrl(String joinUrl) { this.joinUrl = joinUrl; }

    public LocalDateTime getBookedAt() { return bookedAt; }
    public void setBookedAt(LocalDateTime bookedAt) { this.bookedAt = bookedAt; }
}
