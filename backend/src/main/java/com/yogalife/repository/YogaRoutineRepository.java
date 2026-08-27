package com.yogalife.repository;

import com.yogalife.model.YogaRoutine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface YogaRoutineRepository extends JpaRepository<YogaRoutine, Long> {
    List<YogaRoutine> findByTargetGoalIgnoreCase(String targetGoal);
    List<YogaRoutine> findByIsAiGenerated(Boolean isAiGenerated);
}
