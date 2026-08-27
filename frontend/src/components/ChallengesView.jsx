import React, { useState } from 'react';
import { 
  Trophy, 
  Flame, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  Users, 
  ArrowRight,
  ShieldCheck,
  Award,
  PlusCircle,
  Zap
} from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function ChallengesView() {
  const { addToast } = useToast() || { addToast: () => {} };
  const [joinedChallenges, setJoinedChallenges] = useState([1]); // Default enrolled challenge ID 1

  const [challenges, setChallenges] = useState([
    {
      id: 1,
      title: "30-Day Sunrise Vinyasa Journey",
      category: "Morning Energy",
      durationDays: 30,
      currentDay: 7,
      participantsCount: 1420,
      rewardBadge: "Sunrise Master Badge",
      description: "Awaken your mind and body with 15 minutes of dynamic morning flows every single day for 30 days.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
      milestones: [
        { day: 1, title: "Foundation & Grounding", completed: true },
        { day: 7, title: "Spinal Mobility Milestone", completed: true },
        { day: 14, title: "Warrior Balance Peak", completed: false },
        { day: 30, title: "Sunrise Master Completion", completed: false }
      ]
    },
    {
      id: 2,
      title: "14-Day Hip Opener & Flexibility Sprint",
      category: "Flexibility",
      durationDays: 14,
      currentDay: 3,
      participantsCount: 890,
      rewardBadge: "Flexibility Guru",
      description: "Target deep fascia tightness in hips, hamstrings, and lower back with targeted floor holds.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500",
      milestones: [
        { day: 1, title: "Hip Joint Assessment", completed: true },
        { day: 7, title: "Pigeon Pose Deepening", completed: false },
        { day: 14, title: "Full Split Preparation", completed: false }
      ]
    },
    {
      id: 3,
      title: "7-Day Mindful Breathwork & Sleep Reset",
      category: "Pranayama & Sleep",
      durationDays: 7,
      currentDay: 1,
      participantsCount: 2150,
      rewardBadge: "Peaceful Mind Badge",
      description: "Master 4-7-8 and Box breathing before sleep to lower stress hormones and achieve restorative REM sleep.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500",
      milestones: [
        { day: 1, title: "Box Breathing Intro", completed: true },
        { day: 4, title: "Anulom Vilom Balance", completed: false },
        { day: 7, title: "Deep Sleep Mastery", completed: false }
      ]
    }
  ]);

  const handleToggleJoin = (id, title) => {
    if (joinedChallenges.includes(id)) {
      setJoinedChallenges(prev => prev.filter(cId => cId !== id));
      if (addToast) addToast(`Left challenge: ${title}`, 'info');
    } else {
      setJoinedChallenges(prev => [...prev, id]);
      if (addToast) addToast(`Enrolled in ${title}! +100 XP awarded`, 'success');
      api.sendNotification({
        userId: 1,
        recipientEmail: 'aria.yogi@yogalife.com',
        channel: 'EMAIL',
        type: 'STREAK_ALERT',
        title: 'Joined New Challenge Quest!',
        message: `You successfully enrolled in ${title}. Keep up the streak!`
      });
    }
  };

  const handleCheckInTask = (chalId) => {
    setChallenges(prev => prev.map(c => {
      if (c.id === chalId) {
        const nextDay = Math.min(c.durationDays, c.currentDay + 1);
        const updatedMilestones = c.milestones.map(m => m.day <= nextDay ? { ...m, completed: true } : m);
        if (addToast) addToast(`Check-In Completed! Advanced to Day ${nextDay} of "${c.title}" (+150 XP)`, 'success');
        return {
          ...c,
          currentDay: nextDay,
          milestones: updatedMilestones
        };
      }
      return c;
    }));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          <Trophy className="w-3.5 h-3.5 text-amber-600" />
          <span>Real Interactive Transformation Quests</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Wellness Challenges & Ongoing Tasks
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Enroll in live community challenge quests, check-in today's practice tasks, and earn exclusive milestone badges.
        </p>
      </div>

      {/* Challenge Cards List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {challenges.map((chal) => {
          const isJoined = joinedChallenges.includes(chal.id);
          const progressPercent = Math.round((chal.currentDay / chal.durationDays) * 100);

          return (
            <div key={chal.id} className="glass-card rounded-3xl overflow-hidden border border-sand-200 shadow-lg flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
              
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={chal.image}
                    alt={chal.title}
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-amber-900 text-xs font-bold">
                    {chal.category}
                  </div>
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>{chal.participantsCount} Yogis Enrolled</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-slate-900">{chal.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{chal.description}</p>
                  </div>

                  {/* Reward Badge */}
                  <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500 text-white shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-amber-900 uppercase">Reward Badge</div>
                      <div className="text-xs font-bold text-slate-900">{chal.rewardBadge}</div>
                    </div>
                  </div>

                  {/* Progress Bar & Check-In Action if Enrolled */}
                  {isJoined && (
                    <div className="space-y-3 p-4 rounded-2xl bg-sand-50 border border-sand-200">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                        <span>Challenge Progress ({progressPercent}%)</span>
                        <span className="text-amber-700">Day {chal.currentDay} / {chal.durationDays}</span>
                      </div>
                      <div className="w-full bg-sand-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-amber-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>

                      {/* Daily Task Check-In Button */}
                      <button
                        onClick={() => handleCheckInTask(chal.id)}
                        className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-95"
                      >
                        <Zap className="w-4 h-4 fill-amber-200 text-amber-200" />
                        <span>Check-In Today's Task (+150 XP)</span>
                      </button>
                    </div>
                  )}

                  {/* Milestones list */}
                  <div className="space-y-2 pt-2 border-t border-sand-200">
                    <span className="text-[11px] font-bold text-slate-700 uppercase block">Milestones</span>
                    {chal.milestones.map((ms, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs text-slate-600">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className={`w-4 h-4 ${ms.completed ? 'text-emerald-600 fill-emerald-100' : 'text-slate-300'}`} />
                          <span className={ms.completed ? 'line-through text-slate-400 font-medium' : 'font-semibold'}>
                            {ms.title}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">Day {ms.day}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => handleToggleJoin(chal.id, chal.title)}
                  className={`w-full py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all ${
                    isJoined
                      ? 'bg-sand-200 hover:bg-rose-100 text-slate-700 hover:text-rose-800'
                      : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                  }`}
                >
                  {isJoined ? (
                    <span>Leave Challenge Quest</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-emerald-200" />
                      <span>Enroll in Challenge Quest</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
