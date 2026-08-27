package com.yogalife.repository;

import com.yogalife.model.Asana;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AsanaRepository extends JpaRepository<Asana, Long> {
    Optional<Asana> findByCode(String code);
    List<Asana> findByCategoryIgnoreCase(String category);
    List<Asana> findByDifficultyIgnoreCase(String difficulty);
}
