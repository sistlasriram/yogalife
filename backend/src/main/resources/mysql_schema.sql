-- ====================================================================
-- YOGALIFE PLATFORM — COMPLETE PRODUCTION MYSQL RELATIONAL SCHEMA (29 DDL TABLES)
-- ====================================================================

CREATE DATABASE IF NOT EXISTS yogalifedb DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE yogalifedb;

-- 1. ROLES TABLE
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- BCrypt 60-char hash
    full_name VARCHAR(100),
    role VARCHAR(30) NOT NULL DEFAULT 'ROLE_USER',
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_users_username (username),
    INDEX idx_users_email (email),
    INDEX idx_users_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. USER PROFILES TABLE
CREATE TABLE IF NOT EXISTS user_profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    experience_level VARCHAR(30) DEFAULT 'Beginner',
    primary_goal VARCHAR(100) DEFAULT 'Flexibility & Stress Relief',
    daily_goal_minutes INT DEFAULT 20,
    avatar_url VARCHAR(500),
    dietary_preference VARCHAR(50) DEFAULT 'Vegetarian',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_profile_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. YOGA TYPES (CATEGORIES) TABLE
CREATE TABLE IF NOT EXISTS yoga_types (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    difficulty_level VARCHAR(30) DEFAULT 'All Levels',
    icon_key VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. YOGA EXERCISES (ASANAS) TABLE
CREATE TABLE IF NOT EXISTS yoga_exercises (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    english_name VARCHAR(100) NOT NULL,
    sanskrit_name VARCHAR(100) NOT NULL,
    yoga_type_id BIGINT,
    difficulty VARCHAR(30) NOT NULL,
    description TEXT,
    benefits TEXT,
    instructions TEXT,
    precautions TEXT,
    target_hip_angle DOUBLE PRECISION,
    target_knee_angle DOUBLE PRECISION,
    target_spine_angle DOUBLE PRECISION,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (yoga_type_id) REFERENCES yoga_types(id) ON DELETE SET NULL,
    INDEX idx_exercise_code (code),
    INDEX idx_exercise_type (yoga_type_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. YOGA PROGRAMS TABLE
CREATE TABLE IF NOT EXISTS yoga_programs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    target_goal VARCHAR(50) NOT NULL,
    difficulty VARCHAR(30) NOT NULL,
    total_duration_minutes INT NOT NULL,
    is_ai_generated BOOLEAN DEFAULT FALSE,
    creator_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_program_goal (target_goal)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. YOGA SESSIONS TABLE
CREATE TABLE IF NOT EXISTS yoga_sessions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    program_id BIGINT,
    session_date DATE NOT NULL,
    duration_minutes INT NOT NULL,
    calories_burned INT DEFAULT 0,
    posture_accuracy_score DOUBLE PRECISION,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (program_id) REFERENCES yoga_programs(id) ON DELETE SET NULL,
    INDEX idx_session_user_date (user_id, session_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. TRAINERS TABLE
CREATE TABLE IF NOT EXISTS trainers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    specialization VARCHAR(150) NOT NULL,
    certification_url VARCHAR(500),
    bio TEXT,
    hourly_rate DECIMAL(10, 2),
    approval_status VARCHAR(30) DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_trainer_status (approval_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. TRAINER SCHEDULES TABLE
CREATE TABLE IF NOT EXISTS trainer_schedules (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    trainer_id BIGINT NOT NULL,
    class_name VARCHAR(150) NOT NULL,
    schedule_time VARCHAR(100) NOT NULL,
    duration_minutes INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    max_capacity INT DEFAULT 25,
    join_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainer_id) REFERENCES trainers(id) ON DELETE CASCADE,
    INDEX idx_schedule_trainer (trainer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    schedule_id BIGINT,
    class_name VARCHAR(150) NOT NULL,
    instructor_name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(30) DEFAULT 'PAID & CONFIRMED',
    join_url VARCHAR(500),
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (schedule_id) REFERENCES trainer_schedules(id) ON DELETE SET NULL,
    INDEX idx_booking_user (user_id),
    INDEX idx_booking_status (payment_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. YOUTUBE VIDEOS TABLE
CREATE TABLE IF NOT EXISTS youtube_videos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    video_id VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    channel_title VARCHAR(150) NOT NULL,
    description TEXT,
    thumbnail_url VARCHAR(500),
    category VARCHAR(50) NOT NULL,
    duration VARCHAR(20),
    embed_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_youtube_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. FAVORITES TABLE
CREATE TABLE IF NOT EXISTS favorites (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    item_type VARCHAR(30) NOT NULL, -- EXERCISE, VIDEO, PROGRAM
    item_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_fav_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 13. WATCH HISTORY TABLE
CREATE TABLE IF NOT EXISTS watch_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    video_id BIGINT NOT NULL,
    watched_seconds INT DEFAULT 0,
    completed BOOLEAN DEFAULT FALSE,
    watched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (video_id) REFERENCES youtube_videos(id) ON DELETE CASCADE,
    INDEX idx_watch_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 14. MEALS TABLE
CREATE TABLE IF NOT EXISTS meals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    meal_type VARCHAR(30) NOT NULL, -- Breakfast, Lunch, Dinner, Snack
    calories INT DEFAULT 0,
    sattvic_rating VARCHAR(50) DEFAULT 'High Prana',
    recipe_instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 15. NUTRITION ENTRIES TABLE
CREATE TABLE IF NOT EXISTS nutrition_entries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    meal_id BIGINT,
    entry_date DATE NOT NULL,
    custom_meal_name VARCHAR(150),
    calories INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE SET NULL,
    INDEX idx_nutr_user_date (user_id, entry_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 16. WATER ENTRIES TABLE
CREATE TABLE IF NOT EXISTS water_entries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    log_date DATE NOT NULL,
    glasses_count INT DEFAULT 0,
    target_glasses INT DEFAULT 8,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_water_user_date (user_id, log_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 17. WELLNESS PLANS TABLE
CREATE TABLE IF NOT EXISTS wellness_plans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_name VARCHAR(150) NOT NULL,
    target_goal VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 18. WELLNESS ACTIVITIES TABLE
CREATE TABLE IF NOT EXISTS wellness_activities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    plan_id BIGINT NOT NULL,
    activity_name VARCHAR(150) NOT NULL,
    activity_type VARCHAR(50) NOT NULL, -- YOGA, BREATHWORK, MEDITATION, HYDRATION
    scheduled_day INT NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (plan_id) REFERENCES wellness_plans(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 19. MOOD ENTRIES TABLE
CREATE TABLE IF NOT EXISTS mood_entries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    mood_type VARCHAR(50) NOT NULL, -- Relaxed, Stressed, Tired, Energetic, Low mood
    notes TEXT,
    logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_mood_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 20. CHAT SESSIONS TABLE
CREATE TABLE IF NOT EXISTS chat_sessions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(150) DEFAULT 'YogaSage Counsel',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 21. CHAT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS chat_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id BIGINT NOT NULL,
    sender VARCHAR(20) NOT NULL, -- USER, AI
    content TEXT NOT NULL,
    category VARCHAR(50),
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 22. CHALLENGES TABLE
CREATE TABLE IF NOT EXISTS challenges (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    duration_days INT NOT NULL,
    reward_badge VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 23. CHALLENGE PARTICIPANTS TABLE
CREATE TABLE IF NOT EXISTS challenge_participants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    challenge_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    current_day INT DEFAULT 1,
    completed BOOLEAN DEFAULT FALSE,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (challenge_id) REFERENCES challenges(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_part_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 24. ACHIEVEMENTS TABLE
CREATE TABLE IF NOT EXISTS achievements (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    xp_reward INT DEFAULT 100,
    icon_key VARCHAR(50)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 25. USER ACHIEVEMENTS TABLE
CREATE TABLE IF NOT EXISTS user_achievements (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    achievement_id BIGINT NOT NULL,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (achievement_id) REFERENCES achievements(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 26. STREAKS TABLE
CREATE TABLE IF NOT EXISTS streaks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    yoga_streak_days INT DEFAULT 0,
    meditation_streak_days INT DEFAULT 0,
    hydration_streak_days INT DEFAULT 0,
    longest_streak_days INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 27. WELLNESS SCORES TABLE
CREATE TABLE IF NOT EXISTS wellness_scores (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    score_date DATE NOT NULL,
    score_value INT NOT NULL, -- 0 to 100
    breakdown_json TEXT,
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_score_user_date (user_id, score_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 28. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    channel VARCHAR(20) NOT NULL, -- EMAIL, SMS, BOTH
    type VARCHAR(50) NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'DELIVERED',
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_notif_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 29. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    trainer_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    rating INT NOT NULL, -- 1 to 5
    comment TEXT,
    trainer_response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainer_id) REFERENCES trainers(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_review_trainer (trainer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
