package com.yogalife.service;

import com.yogalife.dto.*;
import com.yogalife.model.*;
import com.yogalife.repository.AsanaRepository;
import com.yogalife.repository.YogaRoutineRepository;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class AiCoachService {

    private final AsanaRepository asanaRepository;
    private final YogaRoutineRepository routineRepository;

    public AiCoachService(AsanaRepository asanaRepository, YogaRoutineRepository routineRepository) {
        this.asanaRepository = asanaRepository;
        this.routineRepository = routineRepository;
    }

    public PoseFeedbackResponse evaluatePose(PoseFeedbackRequest req) {
        Optional<Asana> asanaOpt = asanaRepository.findByCode(req.getAsanaCode());
        if (asanaOpt.isEmpty()) {
            return new PoseFeedbackResponse(80.0, "Good Form", List.of("Maintain steady breathing"), "Hold position smoothly.", true);
        }

        Asana asana = asanaOpt.get();
        double targetHip = asana.getTargetHipAngle() != null ? asana.getTargetHipAngle() : 180.0;
        double targetKnee = asana.getTargetKneeAngle() != null ? asana.getTargetKneeAngle() : 180.0;
        double targetSpine = asana.getTargetSpineAngle() != null ? asana.getTargetSpineAngle() : 180.0;

        double currentHip = req.getCurrentHipAngle() != null ? req.getCurrentHipAngle() : targetHip;
        double currentKnee = req.getCurrentKneeAngle() != null ? req.getCurrentKneeAngle() : targetKnee;
        double currentSpine = req.getCurrentSpineAngle() != null ? req.getCurrentSpineAngle() : targetSpine;

        double diffHip = Math.abs(currentHip - targetHip);
        double diffKnee = Math.abs(currentKnee - targetKnee);
        double diffSpine = Math.abs(currentSpine - targetSpine);

        double totalDiff = (diffHip + diffKnee + diffSpine) / 3.0;
        double score = Math.max(0.0, Math.min(100.0, 100.0 - (totalDiff * 0.85)));

        List<String> cues = new ArrayList<>();
        String statusLabel;
        String audioInstruction;

        if (diffHip > 15.0) {
            cues.add(currentHip < targetHip ? "Hinge slightly deeper at the hips." : "Engage core to square your hips.");
        }
        if (diffKnee > 15.0) {
            cues.add(currentKnee < targetKnee ? "Softly straighten your front knee slightly." : "Stack your front knee directly over your ankle.");
        }
        if (diffSpine > 15.0) {
            cues.add(currentSpine < targetSpine ? "Lengthen your spine upwards from crown to tailbone." : "Relax shoulders away from ears and elongate torso.");
        }

        if (score >= 90.0) {
            statusLabel = "Perfect Form!";
            audioInstruction = "Sublime posture! Relax your facial muscles, breathe deeply through your nose, and hold.";
        } else if (score >= 75.0) {
            statusLabel = "Great Alignment";
            audioInstruction = "Great posture. Make minor adjustments to your alignment as indicated.";
        } else {
            statusLabel = "Adjustment Needed";
            audioInstruction = "Refine your stance. Focus on grounding your foundation and keeping your spine long.";
        }

        if (cues.isEmpty()) {
            cues.add("Flawless alignment! Deepen your breath.");
        }

        return new PoseFeedbackResponse(
            Math.round(score * 10.0) / 10.0,
            statusLabel,
            cues,
            audioInstruction,
            score >= 75.0
        );
    }

    public YogaRoutine generateCustomRoutine(RoutineRequest req) {
        List<Asana> allAsanas = asanaRepository.findAll();
        if (allAsanas.isEmpty()) {
            return new YogaRoutine("AI Custom Flow", "Default balanced sequence", req.getTargetGoal(), req.getDifficulty(), 15, 120, true, "YogaLife AI Coach");
        }

        String goal = req.getTargetGoal() != null ? req.getTargetGoal() : "Flexibility";
        String difficulty = req.getDifficulty() != null ? req.getDifficulty() : "Beginner";
        int durationMins = req.getDurationMinutes() != null ? req.getDurationMinutes() : 20;

        List<Asana> filtered = allAsanas.stream()
                .filter(a -> a.getDifficulty().equalsIgnoreCase(difficulty) || difficulty.equalsIgnoreCase("Intermediate"))
                .toList();

        if (filtered.isEmpty()) filtered = allAsanas;

        List<Asana> selected = new ArrayList<>(filtered);
        Collections.shuffle(selected);

        int poseCount = Math.max(3, Math.min(8, durationMins / 3));
        List<Asana> finalPoses = selected.subList(0, Math.min(poseCount, selected.size()));

        String routineTitle = "AI " + goal + " Masterclass (" + durationMins + " Min)";
        String routineDesc = "Personalized intelligent flow crafted specifically for " + goal.toLowerCase() + " at " + difficulty.toLowerCase() + " level.";

        YogaRoutine routine = new YogaRoutine(
                routineTitle,
                routineDesc,
                goal,
                difficulty,
                durationMins,
                durationMins * 8,
                true,
                "YogaLife AI Coach"
        );

        int stepNum = 1;
        int timePerPose = (durationMins * 60) / finalPoses.size();
        for (Asana asana : finalPoses) {
            RoutineStep step = new RoutineStep(
                    stepNum++,
                    timePerPose,
                    "Focus on controlled breathing during " + asana.getEnglishName(),
                    asana
            );
            routine.addStep(step);
        }

        return routineRepository.save(routine);
    }

    public AiChatResponse handleWellnessChat(AiChatRequest req) {
        String msg = req.getUserMessage() != null ? req.getUserMessage().toLowerCase() : "";
        String reply;
        List<String> asanas = new ArrayList<>();
        List<String> tips = new ArrayList<>();

        if (msg.contains("food") || msg.contains("diet") || msg.contains("sattvic") || msg.contains("eat") || msg.contains("nutrition")) {
            reply = "In Yogic philosophy, a Sattvic diet emphasizes fresh, clean, plant-based foods that bring mental clarity, vitality, and peace. Focus on prana-rich ingredients such as fresh fruits, steamed greens, sprouted grains, nuts, and herbal infusions.";
            asanas.addAll(List.of("Paschimottanasana (Seated Forward Bend)", "Ardha Matsyendrasana (Half Lord of the Fishes)"));
            tips.addAll(List.of(
                "Eat slowly in a calm environment without digital screens.",
                "Drink warm water or ginger tea 30 minutes before meals.",
                "Avoid heavy meals within 2-3 hours of practicing Asanas."
            ));
        } else if (msg.contains("stress") || msg.contains("anxiety") || msg.contains("sleep") || msg.contains("calm") || msg.contains("relax")) {
            reply = "To calm an overactive nervous system, activate the parasympathetic vagus nerve response through extended exhalations. Practice Pranayama like Anulom Vilom (Nadi Shodhana) or 4-7-8 Box Breathing.";
            asanas.addAll(List.of("Balasana (Child's Pose)", "Viparita Karani (Legs Up The Wall)", "Savasana (Corpse Pose)"));
            tips.addAll(List.of(
                "Perform 5 minutes of 4-7-8 breathing before sleep.",
                "Diffusing lavender or sandalwood essential oils during practice.",
                "Journal 3 things you are grateful for each evening."
            ));
        } else if (msg.contains("back") || msg.contains("pain") || msg.contains("posture") || msg.contains("stiff")) {
            reply = "Spinal mobility and core stability are essential for alleviating back tension. Focus on cat-cow flexions, gentle spinal twists, and hamstring extensions to release lower back pressure.";
            asanas.addAll(List.of("Marjaryasana-Bitilasana (Cat-Cow)", "Bhujangasana (Cobra Pose)", "Setu Bandhasana (Bridge Pose)"));
            tips.addAll(List.of(
                "Keep knees slightly bent during forward folds if hamstrings are tight.",
                "Engage Uddiyana Bandha (navel to spine) during transitions.",
                "Take 2-minute posture movement breaks every hour while working."
            ));
        } else {
            reply = "Welcome to YogaLife AI Coach! Yoga is the journey of the self, through the self, to the self. Whether you are aiming to increase flexibility, build core power, or reduce stress, consistency and mindfulness are your greatest allies.";
            asanas.addAll(List.of("Tadasana (Mountain Pose)", "Adho Mukha Svanasana (Downward Dog)", "Virabhadrasana II (Warrior II)"));
            tips.addAll(List.of(
                "Maintain equal length in your inhalation and exhalation.",
                "Honor your body's limits and never push into sharp pain.",
                "Set a consistent daily time for your practice."
            ));
        }

        return new AiChatResponse(reply, req.getCategory() != null ? req.getCategory() : "General", asanas, tips);
    }
}
