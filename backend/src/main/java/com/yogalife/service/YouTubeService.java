package com.yogalife.service;

import com.yogalife.dto.YouTubeVideoDto;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class YouTubeService {

    private final List<YouTubeVideoDto> curatedCatalog = List.of(
        new YouTubeVideoDto(
            "v7SN-d4qXx0",
            "20 Min Full Body Morning Yoga Flow",
            "Yoga With Adriene",
            "Start your day grounded and energised with this 20-minute gentle morning movement flow.",
            "https://img.youtube.com/vi/v7SN-d4qXx0/hqdefault.jpg",
            "Morning Flow",
            "20:15"
        ),
        new YouTubeVideoDto(
            "sTANio_2E0Q",
            "15 Min Deep Stretch Yin Yoga for Flexibility",
            "Boho Beautiful Yoga",
            "Release hip tightness, lengthen hamstrings, and unwind your spine with gentle floor holds.",
            "https://img.youtube.com/vi/sTANio_2E0Q/hqdefault.jpg",
            "Flexibility",
            "15:40"
        ),
        new YouTubeVideoDto(
            "inpok4MKVLM",
            "10 Min Evening Bedtime Yoga for Deep Sleep",
            "Yoga With Kassandra",
            "Slow restorative stretches designed to calm the mind and prepare your nervous system for sleep.",
            "https://img.youtube.com/vi/inpok4MKVLM/hqdefault.jpg",
            "Sleep & Relaxation",
            "10:25"
        ),
        new YouTubeVideoDto(
            "hJbRpHZr_d0",
            "Pranayama Masterclass: Nadi Shodhana & Box Breathing",
            "Yogic Wisdom Channel",
            "Guided breathwork technique tutorial for stress relief, mental balance, and prana activation.",
            "https://img.youtube.com/vi/hJbRpHZr_d0/hqdefault.jpg",
            "Pranayama",
            "12:50"
        ),
        new YouTubeVideoDto(
            "4vTJHUDB5ak",
            "Core Power Vinyasa Flow & Arm Balances",
            "Travis Eliot Yoga",
            "Dynamic strength-building vinyasa targeting abdominal core, shoulders, and balance stability.",
            "https://img.youtube.com/vi/4vTJHUDB5ak/hqdefault.jpg",
            "Power Vinyasa",
            "25:00"
        )
    );

    public List<YouTubeVideoDto> searchVideos(String query, String category) {
        if (category != null && !category.isBlank() && !category.equalsIgnoreCase("All")) {
            return curatedCatalog.stream()
                    .filter(v -> v.getCategory().equalsIgnoreCase(category) || v.getTitle().toLowerCase().contains(category.toLowerCase()))
                    .collect(Collectors.toList());
        }
        if (query != null && !query.isBlank()) {
            String q = query.toLowerCase();
            return curatedCatalog.stream()
                    .filter(v -> v.getTitle().toLowerCase().contains(q) || v.getDescription().toLowerCase().contains(q))
                    .collect(Collectors.toList());
        }
        return curatedCatalog;
    }
}
