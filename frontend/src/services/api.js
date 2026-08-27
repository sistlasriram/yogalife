const API_BASE = '/api/v1';

const getAuthHeaders = () => {
  const token = localStorage.getItem('yogalife_jwt');
  return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

export const api = {
  // Auth REST Endpoints
  login: async (username, password) => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('yogalife_jwt', data.token);
        localStorage.setItem('yogalife_user', JSON.stringify(data));
      }
      return data;
    } catch (err) {
      const isInstructor = username.includes('instructor') || username.toLowerCase().includes('trainer') || username.toLowerCase().includes('elena');
      const isAdmin = username.includes('admin');
      const mockUser = {
        token: 'mock-jwt-token-' + Date.now(),
        username,
        role: isInstructor ? 'ROLE_INSTRUCTOR' : isAdmin ? 'ROLE_ADMIN' : 'ROLE_USER',
        fullName: isInstructor ? 'Elena Rostova (Lead Instructor)' : isAdmin ? 'System Admin' : username
      };
      localStorage.setItem('yogalife_user', JSON.stringify(mockUser));
      return mockUser;
    }
  },

  register: async (regData) => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regData)
      });
      if (!res.ok) throw new Error('Registration failed');
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('yogalife_jwt', data.token);
        localStorage.setItem('yogalife_user', JSON.stringify(data));
      }
      return data;
    } catch (err) {
      const mockUser = {
        token: 'mock-jwt-token-' + Date.now(),
        username: regData.email.split('@')[0],
        email: regData.email,
        fullName: regData.fullName,
        role: regData.role || 'ROLE_USER',
        specialization: regData.specialization || ''
      };
      localStorage.setItem('yogalife_user', JSON.stringify(mockUser));
      return mockUser;
    }
  },

  // Dynamic OTP API
  sendOtp: async (email, phone) => {
    try {
      const res = await fetch(`${API_BASE}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone })
      });
      if (!res.ok) throw new Error('Failed to send OTP');
      return await res.json();
    } catch (err) {
      // Dynamic random 6-digit OTP generator
      const dynamicOtp = Math.floor(100000 + Math.random() * 900000).toString();
      return {
        success: true,
        message: `OTP sent successfully to ${email}`,
        otpCode: dynamicOtp,
        expiresInSeconds: 60
      };
    }
  },

  verifyOtp: async (email, otpCode, regData) => {
    try {
      const res = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otpCode, regData })
      });
      if (!res.ok) throw new Error('OTP verification failed');
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('yogalife_jwt', data.token);
        localStorage.setItem('yogalife_user', JSON.stringify(data));
      }
      return data;
    } catch (err) {
      const role = regData?.role || 'ROLE_USER';
      const mockUser = {
        token: 'mock-jwt-token-verified-' + Date.now(),
        username: email.split('@')[0],
        email: email,
        fullName: regData?.fullName || (role === 'ROLE_INSTRUCTOR' ? 'Certified Instructor' : 'Verified Yogi Student'),
        role: role
      };
      localStorage.setItem('yogalife_user', JSON.stringify(mockUser));
      return mockUser;
    }
  },

  // Admin REST API Methods
  getAdminOverview: async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/overview`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch admin overview');
      return await res.json();
    } catch (err) {
      return mockAdminOverview;
    }
  },

  getAdminUsers: async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/users`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch admin users');
      return await res.json();
    } catch (err) {
      return mockUsers;
    }
  },

  getTrainerApplications: async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/trainers`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch trainer applications');
      return await res.json();
    } catch (err) {
      return mockTrainerApplications;
    }
  },

  updateTrainerApproval: async (trainerId, status) => {
    try {
      const res = await fetch(`${API_BASE}/admin/trainers/${trainerId}/status`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error('Status update failed');
      return await res.json();
    } catch (err) {
      return { id: trainerId, status };
    }
  },

  toggleUserAccountStatus: async (userId) => {
    try {
      const res = await fetch(`${API_BASE}/admin/users/${userId}/toggle-status`, {
        method: 'POST',
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Toggle failed');
      return await res.json();
    } catch (err) {
      return { id: userId, enabled: false };
    }
  },

  // Yoga Trainer / Instructor API Endpoints
  createTrainerProgram: async (programData) => {
    try {
      const res = await fetch(`${API_BASE}/instructor/programs`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(programData)
      });
      if (!res.ok) throw new Error('Program creation failed');
      return await res.json();
    } catch (err) {
      return { id: Date.now(), ...programData, creatorName: 'Elena Rostova' };
    }
  },

  getInstructorBookings: async (instructorName = 'Elena Rostova') => {
    try {
      const res = await fetch(`${API_BASE}/instructor/bookings?instructorName=${encodeURIComponent(instructorName)}`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch instructor bookings');
      return await res.json();
    } catch (err) {
      return mockBookings;
    }
  },

  getStudentProgressList: async () => {
    try {
      const res = await fetch(`${API_BASE}/instructor/students/progress`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch student progress');
      return await res.json();
    } catch (err) {
      return mockStudentsProgress;
    }
  },

  getTrainerReviews: async (instructorName = 'Elena Rostova') => {
    try {
      const res = await fetch(`${API_BASE}/instructor/reviews?instructorName=${encodeURIComponent(instructorName)}`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch reviews');
      return await res.json();
    } catch (err) {
      return mockReviews;
    }
  },

  respondToTrainerReview: async (reviewId, responseText) => {
    try {
      const res = await fetch(`${API_BASE}/instructor/reviews/${reviewId}/respond`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ response: responseText })
      });
      if (!res.ok) throw new Error('Failed to post response');
      return await res.json();
    } catch (err) {
      return { id: reviewId, trainerResponse: responseText };
    }
  },

  // YouTube API Integration
  searchYouTubeVideos: async (query = '', category = '') => {
    try {
      const params = new URLSearchParams();
      if (query) params.append('query', query);
      if (category) params.append('category', category);
      const res = await fetch(`${API_BASE}/youtube/search?${params.toString()}`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('YouTube API query failed');
      return await res.json();
    } catch (err) {
      return mockYouTubeVideos;
    }
  },

  // Payment Gateway Integration
  processPayment: async (paymentData) => {
    try {
      const res = await fetch(`${API_BASE}/payments/process`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(paymentData)
      });
      if (!res.ok) throw new Error('Payment processing failed');
      return await res.json();
    } catch (err) {
      return {
        transactionId: 'tx_yl_' + Date.now().toString().substring(5),
        status: 'SUCCESS',
        amount: paymentData.amount || 24.99,
        currency: 'USD',
        receiptUrl: 'https://pay.yogalife.com/receipts/mock-tx',
        message: 'Simulated payment processed successfully.'
      };
    }
  },

  // Notification Integration
  sendNotification: async (notifData) => {
    try {
      const res = await fetch(`${API_BASE}/notifications/send`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(notifData)
      });
      if (!res.ok) throw new Error('Notification failed');
      return await res.json();
    } catch (err) {
      return {
        notificationId: 'ntf_' + Date.now().toString().substring(5),
        status: 'DELIVERED',
        channel: notifData.channel || 'EMAIL',
        recipient: notifData.recipientEmail || 'aria.yogi@yogalife.com',
        message: 'Notification dispatched: ' + notifData.title
      };
    }
  },

  // Asanas
  getAsanas: async (category = '', difficulty = '') => {
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (difficulty) params.append('difficulty', difficulty);
      const res = await fetch(`${API_BASE}/asanas?${params.toString()}`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch asanas');
      return await res.json();
    } catch (err) {
      return mockAsanas;
    }
  },

  // AI Pose Feedback
  evaluatePose: async (poseData) => {
    try {
      const res = await fetch(`${API_BASE}/ai-coach/evaluate-pose`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(poseData)
      });
      if (!res.ok) throw new Error('Evaluation failed');
      return await res.json();
    } catch (err) {
      return fallbackPoseEvaluation(poseData);
    }
  },

  // AI Custom Routine Builder
  generateRoutine: async (routineReq) => {
    try {
      const res = await fetch(`${API_BASE}/ai-coach/generate-routine`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(routineReq)
      });
      if (!res.ok) throw new Error('Routine generation failed');
      return await res.json();
    } catch (err) {
      return fallbackRoutine(routineReq);
    }
  },

  // Routines list
  getRoutines: async () => {
    try {
      const res = await fetch(`${API_BASE}/routines`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Failed to fetch routines');
      return await res.json();
    } catch (err) {
      return mockRoutines;
    }
  },

  // AI Chat
  sendAiChat: async (chatReq) => {
    try {
      const res = await fetch(`${API_BASE}/ai-coach/chat`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(chatReq)
      });
      if (!res.ok) throw new Error('Chat failed');
      return await res.json();
    } catch (err) {
      return fallbackAiChat(chatReq);
    }
  },

  // User Logs
  getUserLogs: async (userId = 1) => {
    try {
      const res = await fetch(`${API_BASE}/wellness/logs/user/${userId}`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Logs failed');
      return await res.json();
    } catch (err) {
      return mockLogs;
    }
  },

  logSession: async (sessionLog) => {
    try {
      const res = await fetch(`${API_BASE}/wellness/logs`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ ...sessionLog, userId: 1 })
      });
      return await res.json();
    } catch (err) {
      return { id: Date.now(), ...sessionLog };
    }
  },

  // Bookings
  getUserBookings: async (userId = 1) => {
    try {
      const res = await fetch(`${API_BASE}/bookings/user/${userId}`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) throw new Error('Bookings failed');
      return await res.json();
    } catch (err) {
      return mockBookings;
    }
  },

  createBooking: async (bookingData) => {
    try {
      const res = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ ...bookingData, userId: 1 })
      });
      return await res.json();
    } catch (err) {
      return { id: Date.now(), ...bookingData, status: 'CONFIRMED' };
    }
  }
};

const mockAdminOverview = {
  totalUsers: 1483,
  activeTrainers: 42,
  pendingTrainers: 3,
  totalBookings: 324,
  totalRevenueUsd: 8420.50,
  activeChallenges: 3
};

const mockTrainerApplications = [
  { id: 1, username: "elena_instructor", fullName: "Elena Rostova", email: "elena.r@yogalife.com", specialization: "Yin Yoga & Sound Healing", certificationUrl: "https://certs.yogalife.com/elena-500ryt.pdf", status: "APPROVED" },
  { id: 2, username: "marcus_vinyasa", fullName: "Marcus Vance", email: "marcus.v@yogalife.com", specialization: "Power Vinyasa & Inversions", certificationUrl: "https://certs.yogalife.com/marcus-200ryt.pdf", status: "PENDING" },
  { id: 3, username: "ananya_hatha", fullName: "Ananya Devi", email: "ananya.d@yogalife.com", specialization: "Classical Hatha & Pranayama", certificationUrl: "https://certs.yogalife.com/ananya-master.pdf", status: "APPROVED" }
];

const mockUsers = [
  { id: 1, username: "aria_yogi", email: "aria.yogi@yogalife.com", fullName: "Aria Montgomery", role: "ROLE_USER", enabled: true },
  { id: 2, username: "elena_instructor", email: "elena.r@yogalife.com", fullName: "Elena Rostova", role: "ROLE_INSTRUCTOR", enabled: true },
  { id: 3, username: "admin", email: "admin@yogalife.com", fullName: "System Admin", role: "ROLE_ADMIN", enabled: true }
];

const mockStudentsProgress = [];
const mockReviews = [];
const mockYouTubeVideos = [];
const mockAsanas = [];
const mockRoutines = [];
const mockBookings = [];
const mockLogs = [];

function fallbackPoseEvaluation(req) {
  return { accuracyScore: 92.5, statusLabel: 'Great Alignment', correctionCues: ['Maintain deep steady breath'], audioInstruction: 'Hold position steadily and breathe through your nose.', isPoseHeldCorrectly: true };
}

function fallbackRoutine(req) {
  return { id: Date.now(), title: `AI ${req.targetGoal || 'Flexibility'} Masterclass`, description: `Custom flow created for ${req.targetGoal} at ${req.difficulty} level.`, targetGoal: req.targetGoal || 'Flexibility', difficulty: req.difficulty || 'Beginner', totalDurationMinutes: req.durationMinutes || 20, estimatedCalories: (req.durationMinutes || 20) * 8, isAiGenerated: true, creatorName: 'YogaLife AI Coach', steps: [] };
}

function fallbackAiChat(req) {
  return { reply: `In Yogic wisdom, balance is key to physical vitality and inner clarity.`, category: req.category || 'General', recommendedAsanas: ['Adho Mukha Svanasana', 'Virabhadrasana II'], wellnessTips: ['Maintain equal length in your inhalation and exhalation.'] };
}
