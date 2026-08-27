package com.yogalife.repository;

import com.yogalife.model.WellnessLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WellnessLogRepository extends JpaRepository<WellnessLog, Long> {
    List<WellnessLog> findByUserIdOrderByLogDateDesc(Long userId);
}
