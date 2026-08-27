package com.yogalife.service;

import com.yogalife.model.WellnessLog;
import com.yogalife.repository.WellnessLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WellnessService {

    private final WellnessLogRepository wellnessLogRepository;

    public WellnessService(WellnessLogRepository wellnessLogRepository) {
        this.wellnessLogRepository = wellnessLogRepository;
    }

    public WellnessLog logSession(WellnessLog log) {
        return wellnessLogRepository.save(log);
    }

    public List<WellnessLog> getUserLogs(Long userId) {
        return wellnessLogRepository.findByUserIdOrderByLogDateDesc(userId);
    }
}
