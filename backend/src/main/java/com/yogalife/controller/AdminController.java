package com.yogalife.controller;

import com.yogalife.dto.AdminOverviewDto;
import com.yogalife.dto.TrainerApprovalDto;
import com.yogalife.model.UserAccount;
import com.yogalife.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/overview")
    public ResponseEntity<AdminOverviewDto> getOverview() {
        return ResponseEntity.ok(adminService.getPlatformOverview());
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserAccount>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @GetMapping("/trainers")
    public ResponseEntity<List<TrainerApprovalDto>> getTrainerApplications() {
        return ResponseEntity.ok(adminService.getTrainerApplications());
    }

    @PostMapping("/trainers/{id}/status")
    public ResponseEntity<TrainerApprovalDto> updateTrainerStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return ResponseEntity.ok(adminService.updateTrainerStatus(id, status));
    }

    @PostMapping("/users/{id}/toggle-status")
    public ResponseEntity<UserAccount> toggleUserStatus(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.toggleUserStatus(id));
    }
}
