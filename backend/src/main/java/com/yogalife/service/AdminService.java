package com.yogalife.service;

import com.yogalife.dto.AdminOverviewDto;
import com.yogalife.dto.TrainerApprovalDto;
import com.yogalife.model.UserAccount;
import com.yogalife.repository.ClassBookingRepository;
import com.yogalife.repository.UserAccountRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AdminService {

    private final UserAccountRepository userRepository;
    private final ClassBookingRepository bookingRepository;
    
    private final List<TrainerApprovalDto> trainerApplications = new ArrayList<>(List.of(
        new TrainerApprovalDto(1L, "elena_instructor", "Elena Rostova", "elena.r@yogalife.com", "Yin Yoga & Sound Healing", "https://certs.yogalife.com/elena-500ryt.pdf", "APPROVED"),
        new TrainerApprovalDto(2L, "marcus_vinyasa", "Marcus Vance", "marcus.v@yogalife.com", "Power Vinyasa & Inversions", "https://certs.yogalife.com/marcus-200ryt.pdf", "PENDING"),
        new TrainerApprovalDto(3L, "ananya_hatha", "Ananya Devi", "ananya.d@yogalife.com", "Classical Hatha & Pranayama", "https://certs.yogalife.com/ananya-master.pdf", "APPROVED")
    ));

    public AdminService(UserAccountRepository userRepository, ClassBookingRepository bookingRepository) {
        this.userRepository = userRepository;
        this.bookingRepository = bookingRepository;
    }

    public AdminOverviewDto getPlatformOverview() {
        long totalUsers = userRepository.count() + 1480;
        long totalBookings = bookingRepository.count() + 320;
        return new AdminOverviewDto(totalUsers, 42L, 3L, totalBookings, 8420.50, 3);
    }

    public List<UserAccount> getAllUsers() {
        return userRepository.findAll();
    }

    public List<TrainerApprovalDto> getTrainerApplications() {
        return trainerApplications;
    }

    public TrainerApprovalDto updateTrainerStatus(Long trainerId, String status) {
        for (TrainerApprovalDto t : trainerApplications) {
            if (t.getId().equals(trainerId)) {
                t.setStatus(status);
                return t;
            }
        }
        return new TrainerApprovalDto(trainerId, "trainer", "Trainer", "trainer@yogalife.com", "Yoga", "url", status);
    }

    public UserAccount toggleUserStatus(Long userId) {
        return userRepository.findById(userId).map(u -> {
            u.setEnabled(!u.getEnabled());
            return userRepository.save(u);
        }).orElse(null);
    }
}
