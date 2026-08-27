package com.yogalife.config;

import com.yogalife.model.*;
import com.yogalife.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AsanaRepository asanaRepository;
    private final YogaRoutineRepository routineRepository;
    private final UserProfileRepository userRepository;
    private final ClassBookingRepository bookingRepository;
    private final WellnessLogRepository wellnessLogRepository;
    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(AsanaRepository asanaRepository, 
                           YogaRoutineRepository routineRepository,
                           UserProfileRepository userRepository,
                           ClassBookingRepository bookingRepository,
                           WellnessLogRepository wellnessLogRepository,
                           UserAccountRepository userAccountRepository,
                           PasswordEncoder passwordEncoder) {
        this.asanaRepository = asanaRepository;
        this.routineRepository = routineRepository;
        this.userRepository = userRepository;
        this.bookingRepository = bookingRepository;
        this.wellnessLogRepository = wellnessLogRepository;
        this.userAccountRepository = userAccountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // 0. Seed User Accounts & Roles for Auth
        if (userAccountRepository.count() == 0) {
            UserAccount yogiUser = new UserAccount("aria_yogi", passwordEncoder.encode("password123"), "aria.yogi@yogalife.com", "Aria Montgomery", Role.ROLE_USER);
            UserAccount instructorUser = new UserAccount("elena_instructor", passwordEncoder.encode("password123"), "elena@yogalife.com", "Elena Rostova", Role.ROLE_INSTRUCTOR);
            UserAccount adminUser = new UserAccount("admin", passwordEncoder.encode("admin123"), "admin@yogalife.com", "System Admin", Role.ROLE_ADMIN);

            userAccountRepository.saveAll(List.of(yogiUser, instructorUser, adminUser));
        }

        if (asanaRepository.count() > 0) return;

        // 1. Seed Asanas
        Asana adhoMukha = new Asana(
            "adho_mukha_svanasana",
            "Downward-Facing Dog",
            "Adho Mukha Svanasana",
            "Inversion",
            "Beginner",
            "An essential inverted posture that calms the brain, elongates the hamstrings and calves, and strengthens arms and leg roots.",
            "Decompresses spine, improves circulation, calms anxiety, builds arm strength.",
            "Press evenly through palms, lift sitbones toward the sky, lengthen heels toward the mat.",
            "Hamstrings, Calves, Shoulders, Latissimus Dorsi",
            60, 15, "dog",
            120.0, 170.0, 160.0
        );

        Asana virabhadrasana2 = new Asana(
            "virabhadrasana_2",
            "Warrior II",
            "Virabhadrasana II",
            "Standing / Power",
            "Beginner",
            "A powerful standing stance building leg stamina, opening hip flexors, and sharpening focused gaze (Drishti).",
            "Strengthens legs and ankles, expands chest and lungs, builds mental stamina.",
            "Front knee stacked at 90° over front ankle, arms parallel to earth, eyes gazing softly over front fingertips.",
            "Quadriceps, Glutes, Deltoids, Adductors",
            45, 20, "warrior",
            110.0, 90.0, 180.0
        );

        Asana vrikshasana = new Asana(
            "vrikshasana",
            "Tree Pose",
            "Vrikshasana",
            "Balance",
            "Beginner",
            "A graceful standing balance posture cultivating inner calm, ankle stability, and centered focus.",
            "Improves balance and proprioception, tones leg muscles, opens inner hips.",
            "Root standing foot firmly into mat, place foot sole on inner thigh or calf (never knee joint), join hands at heart center.",
            "Ankles, Calves, Abductors, Core",
            45, 12, "tree",
            140.0, 175.0, 180.0
        );

        Asana bhujangasana = new Asana(
            "bhujangasana",
            "Cobra Pose",
            "Bhujangasana",
            "Backbend",
            "Beginner",
            "A invigorating prone backbend that expands the ribcage, strengthens spinal erectors, and elevates energy levels.",
            "Opens heart and lungs, tones spine, stimulates abdominal organs.",
            "Press tops of feet into floor, draw elbows back against ribs, gently peel chest upwards using back muscles.",
            "Erector Spinae, Rhomboids, Glutes",
            30, 10, "cobra",
            150.0, 180.0, 140.0
        );

        Asana balasana = new Asana(
            "balasana",
            "Child's Pose",
            "Balasana",
            "Restorative",
            "Beginner",
            "A gentle resting posture that releases lower back strain, calms the mind, and soothes the nervous system.",
            "Relieves back and neck tension, promotes deep belly breathing, resets nervous system.",
            "Touch big toes together, wide knees, sit hips back onto heels, rest forehead softly on mat.",
            "Lower Back, Glutes, Hips",
            90, 8, "child",
            60.0, 45.0, 150.0
        );

        Asana trikonasana = new Asana(
            "trikonasana",
            "Triangle Pose",
            "Trikonasana",
            "Standing",
            "Intermediate",
            "A classic lateral stretch opening side waist, hamstrings, and thoracic spine with deep grounding.",
            "Stretches legs, opens chest, improves digestion and spinal flexibility.",
            "Keep both legs straight without locking knees, reach top fingertips straight to ceiling.",
            "Hamstrings, Obliques, Shoulders",
            45, 18, "triangle",
            135.0, 175.0, 165.0
        );

        asanaRepository.saveAll(List.of(adhoMukha, virabhadrasana2, vrikshasana, bhujangasana, balasana, trikonasana));

        // 2. Seed Preset Routines
        YogaRoutine morningFlow = new YogaRoutine(
            "Sunrise Energizer Vinyasa",
            "Revitalize your body and focus your mind with a dynamic morning movement flow designed to awaken prana.",
            "Morning Energy",
            "Beginner",
            15,
            110,
            false,
            "Master Guru Ananya"
        );
        morningFlow.addStep(new RoutineStep(1, 120, "Center yourself in Child's Pose", balasana));
        morningFlow.addStep(new RoutineStep(2, 180, "Transition to Downward-Facing Dog", adhoMukha));
        morningFlow.addStep(new RoutineStep(3, 180, "Step into Warrior II (Right Side)", virabhadrasana2));
        morningFlow.addStep(new RoutineStep(4, 180, "Step into Warrior II (Left Side)", virabhadrasana2));
        morningFlow.addStep(new RoutineStep(5, 120, "Ground into Tree Pose balance", vrikshasana));
        morningFlow.addStep(new RoutineStep(6, 120, "Peel up into Cobra Pose", bhujangasana));

        YogaRoutine stressRelief = new YogaRoutine(
            "Deep Evening Stress Unwind",
            "Melt away physical tension and mental chatter with restorative floor holds and heart openers.",
            "Stress Relief",
            "Beginner",
            20,
            90,
            false,
            "Dr. Rajiv Sharma"
        );
        stressRelief.addStep(new RoutineStep(1, 300, "Settle into Child's Pose with deep pranayama", balasana));
        stressRelief.addStep(new RoutineStep(2, 240, "Gentle Cobra Pose back extensions", bhujangasana));
        stressRelief.addStep(new RoutineStep(3, 300, "Supported Downward Dog wall stretch", adhoMukha));
        stressRelief.addStep(new RoutineStep(4, 360, "Triangle Pose hip openers", trikonasana));

        routineRepository.saveAll(List.of(morningFlow, stressRelief));

        // 3. Seed User Profiles
        UserProfile user1 = new UserProfile(
            "aria_yogi",
            "Aria Montgomery",
            "aria.yogi@yogalife.com",
            "Intermediate",
            "Flexibility & Mindfulness",
            25,
            7,
            380,
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
        );
        userRepository.save(user1);

        // 4. Seed Class Bookings
        ClassBooking booking1 = new ClassBooking(
            user1.getId(),
            "Sunset Yin & Sound Bath Sanctuary",
            "Elena Rostova",
            "Yin Yoga",
            "Tomorrow, 6:30 PM EST",
            60,
            24.99,
            "https://meet.yogalife.com/yin-soundbath-772"
        );
        ClassBooking booking2 = new ClassBooking(
            user1.getId(),
            "Pranayama & Kundalini Awakening Masterclass",
            "Swami Dhyan",
            "Breathwork Masterclass",
            "Friday, 8:00 AM EST",
            45,
            19.99,
            "https://meet.yogalife.com/pranayama-live-109"
        );
        bookingRepository.saveAll(List.of(booking1, booking2));

        // 5. Seed Wellness Logs
        WellnessLog log1 = new WellnessLog(user1.getId(), 25, 10, 140, 94.2, "Energized", "Morning Vinyasa felt crisp! AI coach corrected my Warrior II knee depth.");
        WellnessLog log2 = new WellnessLog(user1.getId(), 30, 15, 165, 91.5, "Calm", "Evening restorative session. Improved posture accuracy on Downward Dog.");
        wellnessLogRepository.saveAll(List.of(log1, log2));
    }
}
