package com.yogalife.controller;

import com.yogalife.model.Asana;
import com.yogalife.repository.AsanaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/asanas")
@CrossOrigin(origins = "*")
public class AsanaController {

    @Autowired
    private AsanaRepository asanaRepository;

    @GetMapping
    public ResponseEntity<List<Asana>> getAllAsanas() {
        return ResponseEntity.ok(asanaRepository.findAll());
    }

    @GetMapping("/code/{code}")
    public ResponseEntity<Asana> getAsanaByCode(@PathVariable String code) {
        return asanaRepository.findByCode(code)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Asana>> getAsanasByCategory(@PathVariable String category) {
        return ResponseEntity.ok(asanaRepository.findByCategoryIgnoreCase(category));
    }
}
