package com.yogalife.service;

import com.yogalife.model.Asana;
import com.yogalife.repository.AsanaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AsanaService {

    private final AsanaRepository asanaRepository;

    public AsanaService(AsanaRepository asanaRepository) {
        this.asanaRepository = asanaRepository;
    }

    public List<Asana> getAllAsanas() {
        return asanaRepository.findAll();
    }

    public Optional<Asana> getAsanaByCode(String code) {
        return asanaRepository.findByCode(code);
    }

    public List<Asana> getAsanasByCategory(String category) {
        return asanaRepository.findByCategoryIgnoreCase(category);
    }

    public List<Asana> getAsanasByDifficulty(String difficulty) {
        return asanaRepository.findByDifficultyIgnoreCase(difficulty);
    }
}
