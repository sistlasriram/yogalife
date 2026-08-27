import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Activity, 
  Wind, 
  Bot, 
  Calendar, 
  BarChart3, 
  Flame, 
  Award,
  ChevronDown,
  User,
  ShieldCheck,
  Key,
  LogOut,
  UserCheck,
  Youtube,
  Trophy,
  BookOpen,
  ShieldAlert,
  Heart,
  Utensils,
  BookMarked,
  Sun,
  Moon,
  Users,
  GraduationCap,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function Navbar({ activeTab, setActiveTab, currentStreak = 7, darkMode, setDarkMode }) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { addToast } = useToast() || { addToast: () => {} };
  const [activeUser, setActiveUser] = useState(() => {
    const saved = localStorage.getItem('yogalife_user');
    return saved ? JSON.parse(saved) : {
      username: 'aria_yogi',
      fullName: 'Aria Montgomery',
      role: 'ROLE_USER'
    };
  });

  // Modal Auth State
  const [authTab, setAuthTab] = useState('register'); // 'login' or 'register'
  const [selectedRole, setSelectedRole] = useState('ROLE_USER'); // 'ROLE_USER' or 'ROLE_INSTRUCTOR'
  
  // Registration Form Fields
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regSpecialization, setRegSpecialization] = useState('Hatha & Vinyasa Yoga');

  // Login Form Fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Dynamic OTP Screen State
  const [otpScreen, setOtpScreen] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [otpTimer, setOtpTimer] = useState(60);

  const isInstructor = activeUser.role === 'ROLE_INSTRUCTOR';

  // Countdown timer for OTP
  useEffect(() => {
    let interval = null;
    if (otpScreen && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpScreen, otpTimer]);

  // Handle Send Dynamic OTP for Account Creation
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!regEmail.trim()) {
      if (addToast) addToast('Please enter a valid email address', 'error');
      return;
    }

    try {
      const res = await api.sendOtp(regEmail, regPhone);
      setGeneratedOtp(res.otpCode || '582914');
      setOtpScreen(true);
      setOtpTimer(60);
      if (addToast) addToast(`Dynamic OTP Sent to ${regEmail}: [ ${res.otpCode || '582914'} ]`, 'success');
    } catch (err) {
      setGeneratedOtp('582914');
      setOtpScreen(true);
      setOtpTimer(60);
    }
  };

  // Handle Verify OTP & Create Account
  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    if (enteredOtp.trim() !== generatedOtp.trim()) {
      if (addToast) addToast('Invalid OTP Code! Please enter the correct 6-digit OTP.', 'error');
      return;
    }

    const regData = {
      fullName: regFullName || (selectedRole === 'ROLE_INSTRUCTOR' ? 'Certified Instructor' : 'Yogi Student'),
      email: regEmail,
      phone: regPhone,
      password: regPassword,
      role: selectedRole,
      specialization: regSpecialization
    };

    const user = await api.verifyOtp(regEmail, enteredOtp, regData);
    setActiveUser(user);
    setOtpScreen(false);
    setShowAuthModal(false);

    if (selectedRole === 'ROLE_INSTRUCTOR') {
      setActiveTab('trainer-portal');
      if (addToast) addToast(`Instructor Account Created! Welcome ${user.fullName} (ROLE_INSTRUCTOR)`, 'success');
    } else {
      setActiveTab('dashboard');
      if (addToast) addToast(`Student Account Created! Welcome ${user.fullName} (ROLE_USER)`, 'success');
    }
  };

  // Handle Direct Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;

    const user = await api.login(loginEmail, loginPassword || 'password123');
    setActiveUser(user);
    setShowAuthModal(false);

    if (user.role === 'ROLE_INSTRUCTOR') {
      setActiveTab('trainer-portal');
      if (addToast) addToast(`Logged in as Instructor ${user.fullName || user.username}`, 'success');
    } else if (user.role === 'ROLE_ADMIN') {
      setActiveTab('admin-panel');
      if (addToast) addToast(`Logged in as Admin ${user.fullName || user.username}`, 'success');
    } else {
      setActiveTab('dashboard');
      if (addToast) addToast(`Logged in as Student ${user.fullName || user.username}`, 'success');
    }
  };

  // Quick 1-Click Role Switcher Toggle
  const toggleUserInstructor = async () => {
    const targetUsername = isInstructor ? 'aria_yogi' : 'elena_instructor';
    try {
      const data = await api.login(targetUsername, 'password123');
      setActiveUser(data);
      if (data.role === 'ROLE_INSTRUCTOR') {
        setActiveTab('trainer-portal');
        if (addToast) addToast('Switched to Instructor Mode! Accessing Trainer Portal.', 'success');
      } else {
        setActiveTab('dashboard');
        if (addToast) addToast('Switched to Yogi Student Mode! Accessing Wellness Dashboard.', 'info');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'pose-coach', label: 'AI Pose Coach', icon: Sparkles, badge: 'Live' },
    { id: 'routine-builder', label: 'AI Routine Builder', icon: Flame },
    { id: 'pranayama', label: 'Pranayama Studio', icon: Wind },
    { id: 'asana-library', label: 'Yoga Library', icon: BookMarked },
    { id: 'youtube', label: 'YouTube Hub', icon: Youtube },
    { id: 'mood-yoga', label: 'Mood Yoga', icon: Heart },
    { id: 'nutrition', label: 'Diet & Nutrition', icon: Utensils },
    { id: 'calendar', label: 'Smart Calendar', icon: Calendar },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
    { id: 'trainer-portal', label: 'Trainer Studio', icon: BookOpen, badge: 'Trainer' },
    { id: 'admin-panel', label: 'Admin Control', icon: ShieldAlert, badge: 'Admin' },
    { id: 'yoga-sage', label: 'YogaSage AI', icon: Bot },
    { id: 'marketplace', label: 'Classes & Studio', icon: Calendar },
    { id: 'analytics', label: 'Progress & Stats', icon: BarChart3 },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-colors ${darkMode ? 'bg-slate-900/90 text-white border-b border-slate-800 backdrop-blur-md' : 'glass-panel border-b border-sand-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sage-700 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-sage-500/20">
              <span className="text-2xl">🧘‍♀️</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`font-serif text-2xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-sage-800'}`}>YogaLife</span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">AI-Powered Fitness & Wellness Platform</p>
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className={`hidden lg:flex items-center gap-1 p-1.5 rounded-2xl border overflow-x-auto max-w-2xl no-scrollbar ${darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-sand-100/80 border-sand-200'}`}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? darkMode ? 'bg-sage-600 text-white shadow-sm' : 'bg-white text-sage-800 shadow-sm border border-sand-200'
                      : darkMode ? 'text-slate-300 hover:text-white hover:bg-slate-700' : 'text-slate-600 hover:text-sage-700 hover:bg-white/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sage-500' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.2 text-[8px] bg-amber-100 text-amber-800 font-bold rounded-full animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls Right */}
          <div className="flex items-center gap-3">
            
            {/* Quick Mode Toggle */}
            <button
              onClick={toggleUserInstructor}
              className={`px-3.5 py-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
                isInstructor
                  ? 'bg-amber-600 text-white border-amber-600 hover:bg-amber-700'
                  : 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
              }`}
              title="Click to toggle between Student Yogi and Instructor mode"
            >
              {isInstructor ? (
                <>
                  <GraduationCap className="w-4 h-4 text-amber-200" />
                  <span>INSTRUCTOR</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4 text-emerald-200" />
                  <span>YOGI STUDENT</span>
                </>
              )}
            </button>

            {/* Dark / Light Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-2xl border transition-all ${
                darkMode ? 'bg-slate-800 text-amber-300 border-slate-700 hover:bg-slate-700' : 'bg-sand-100 text-slate-700 border-sand-200 hover:bg-sand-200'
              }`}
              title="Toggle Sanctuary Mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Account Login & Register Opener */}
            <div 
              onClick={() => { setShowAuthModal(true); setOtpScreen(false); }}
              className="flex items-center gap-3 pl-3 border-l border-sand-200 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <div className="relative">
                <img
                  src={isInstructor ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150" : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"}
                  alt="User Avatar"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-sage-500/30"
                />
                <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-bold ${isInstructor ? 'bg-amber-500' : 'bg-emerald-500'}`}>
                  ✓
                </span>
              </div>

              <div className="hidden md:block text-left">
                <div className={`text-xs font-bold flex items-center gap-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  <span>{activeUser.fullName || activeUser.username}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </div>
                <div className={`text-[10px] font-bold flex items-center gap-1 ${isInstructor ? 'text-amber-500' : 'text-emerald-500'}`}>
                  <ShieldCheck className="w-3 h-3" />
                  {activeUser.role ? activeUser.role.replace('ROLE_', '') : 'USER'}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Account Creation & Login Modal with Dynamic OTP */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card p-8 rounded-3xl max-w-lg w-full space-y-6 shadow-2xl bg-white border border-sand-300 animate-fade-in relative overflow-hidden">
            
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-sand-100 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {/* OTP Verification Screen */}
            {otpScreen ? (
              <div className="space-y-5 animate-fade-in">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    <Key className="w-3.5 h-3.5" />
                    <span>DYNAMIC OTP VERIFICATION</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">Verify Your 6-Digit OTP</h3>
                  <p className="text-xs text-slate-600">
                    We sent a dynamic verification code to <span className="font-bold text-slate-900">{regEmail}</span>. Enter it below to activate your account.
                  </p>
                </div>

                {/* Simulated Email OTP Banner */}
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-amber-600" />
                    <div>
                      <div className="text-[10px] font-bold text-amber-900 uppercase">Simulated Email OTP</div>
                      <div className="text-lg font-mono font-extrabold text-amber-950 tracking-widest">{generatedOtp}</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                    Expires in {otpTimer}s
                  </span>
                </div>

                <form onSubmit={handleVerifyAndRegister} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Enter 6-Digit OTP Code</label>
                    <input
                      type="text"
                      maxLength="6"
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      placeholder="e.g. 582914"
                      className="w-full bg-sand-50 border border-sand-300 rounded-xl px-4 py-3 text-center text-xl font-mono font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-sage-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify OTP & Activate Account</span>
                  </button>
                </form>

                <div className="text-center pt-2">
                  <button 
                    onClick={() => setOtpScreen(false)}
                    className="text-xs font-bold text-slate-500 hover:underline"
                  >
                    ← Back to Registration Details
                  </button>
                </div>
              </div>
            ) : (
              /* Auth Form (Login vs Create Account) */
              <div className="space-y-6">
                
                {/* Header & Tabs */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-sand-200 pb-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setAuthTab('register')}
                        className={`text-lg font-serif font-bold transition-colors ${
                          authTab === 'register' ? 'text-sage-800 border-b-2 border-sage-700 pb-1' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        Create Account
                      </button>
                      <span className="text-slate-300">|</span>
                      <button
                        onClick={() => setAuthTab('login')}
                        className={`text-lg font-serif font-bold transition-colors ${
                          authTab === 'login' ? 'text-sage-800 border-b-2 border-sage-700 pb-1' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        Login
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    {authTab === 'register' ? 'Register a new User or Instructor account with dynamic OTP verification.' : 'Sign in to your authenticated YogaLife account.'}
                  </p>
                </div>

                {authTab === 'register' ? (
                  /* Create Account Form */
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    
                    {/* Role Selection Tabs */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 block">Select Account Role</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedRole('ROLE_USER')}
                          className={`p-3.5 rounded-2xl border text-left transition-all ${
                            selectedRole === 'ROLE_USER'
                              ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                              : 'bg-sand-50 text-slate-700 border-sand-300 hover:bg-sand-100'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-bold text-xs">
                            <User className="w-4 h-4" />
                            <span>Yogi Student</span>
                          </div>
                          <div className={`text-[10px] mt-1 ${selectedRole === 'ROLE_USER' ? 'text-emerald-100' : 'text-slate-400'}`}>
                            ROLE_USER Persona
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedRole('ROLE_INSTRUCTOR')}
                          className={`p-3.5 rounded-2xl border text-left transition-all ${
                            selectedRole === 'ROLE_INSTRUCTOR'
                              ? 'bg-amber-600 text-white border-amber-600 shadow-md'
                              : 'bg-sand-50 text-slate-700 border-sand-300 hover:bg-sand-100'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-bold text-xs">
                            <GraduationCap className="w-4 h-4" />
                            <span>Yoga Instructor</span>
                          </div>
                          <div className={`text-[10px] mt-1 ${selectedRole === 'ROLE_INSTRUCTOR' ? 'text-amber-100' : 'text-slate-400'}`}>
                            ROLE_INSTRUCTOR Persona
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Full Name</label>
                      <input
                        type="text"
                        value={regFullName}
                        onChange={(e) => setRegFullName(e.target.value)}
                        placeholder={selectedRole === 'ROLE_INSTRUCTOR' ? 'e.g. Elena Rostova (RYT-500)' : 'e.g. Aria Montgomery'}
                        className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Email Address</label>
                        <input
                          type="email"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="aria@yogalife.com"
                          className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="+1 (555) 234-5678"
                          className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                        />
                      </div>
                    </div>

                    {selectedRole === 'ROLE_INSTRUCTOR' && (
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Yoga Specialization</label>
                        <input
                          type="text"
                          value={regSpecialization}
                          onChange={(e) => setRegSpecialization(e.target.value)}
                          placeholder="e.g. Ashtanga, Vinyasa & Sound Healing"
                          className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                        />
                      </div>
                    )}

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Password</label>
                      <input
                        type="password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sage-700 to-emerald-700 hover:from-sage-800 hover:to-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                      <span>Send Dynamic OTP Verification</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  /* Direct Login Form */
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Email / Username</label>
                      <input
                        type="text"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="aria_yogi or elena_instructor"
                        className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Password</label>
                      <input
                        type="password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-2xl bg-sage-700 hover:bg-sage-800 text-white font-bold text-xs shadow-md transition-all"
                      >
                        Authenticate JWT Session
                      </button>
                    </div>
                  </form>
                )}

              </div>
            )}

          </div>
        </div>
      )}

    </header>
  );
}
