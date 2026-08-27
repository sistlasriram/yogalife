import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Calendar, 
  Clock, 
  Users, 
  Plus, 
  Video, 
  MessageSquare, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  Youtube, 
  Star,
  BookOpen,
  Send
} from 'lucide-react';
import { api } from '../services/api';

export default function TrainerPortalView() {
  const [activeTab, setActiveTab] = useState('programs'); // 'programs', 'schedule', 'students', 'reviews'
  
  // Programs State
  const [programs, setPrograms] = useState([
    {
      id: 1,
      title: "Chakra Balance & Sound Healing Vinyasa",
      targetGoal: "Energy & Balance",
      difficulty: "Intermediate",
      totalDurationMinutes: 45,
      youtubeVideoUrl: "https://www.youtube.com/watch?v=v7SN-d4qXx0",
      creatorName: "Elena Rostova"
    }
  ]);
  const [progTitle, setProgTitle] = useState('');
  const [progGoal, setProgGoal] = useState('Flexibility');
  const [progDiff, setProgDiff] = useState('Beginner');
  const [progDur, setProgDur] = useState(30);
  const [progYoutube, setProgYoutube] = useState('');
  const [showProgForm, setShowProgForm] = useState(false);

  // Student Progress State
  const [students, setStudents] = useState([]);
  
  // Reviews State
  const [reviews, setReviews] = useState([]);
  const [replyText, setReplyText] = useState({});

  useEffect(() => {
    async function loadTrainerData() {
      try {
        const studentData = await api.getStudentProgressList();
        setStudents(studentData);

        const reviewData = await api.getTrainerReviews('Elena Rostova');
        setReviews(reviewData);
      } catch (err) {
        console.error(err);
      }
    }
    loadTrainerData();
  }, []);

  const handleCreateProgram = async (e) => {
    e.preventDefault();
    if (!progTitle.trim()) return;

    const newProg = await api.createTrainerProgram({
      title: progTitle,
      description: `Trainer program curated by Elena Rostova targeting ${progGoal}.`,
      targetGoal: progGoal,
      difficulty: progDiff,
      totalDurationMinutes: Number(progDur),
      youtubeVideoUrl: progYoutube || "https://www.youtube.com/watch?v=v7SN-d4qXx0"
    });

    setPrograms(prev => [newProg, ...prev]);
    setProgTitle('');
    setProgYoutube('');
    setShowProgForm(false);
  };

  const handleSendReply = async (reviewId) => {
    const text = replyText[reviewId];
    if (!text || !text.trim()) return;

    const updated = await api.respondToTrainerReview(reviewId, text);
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, trainerResponse: text } : r));
    setReplyText(prev => ({ ...prev, [reviewId]: '' }));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>Certified Trainer Management Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-2">
            Elena Rostova's Instructor Studio
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Create custom yoga programs, attach YouTube resources, monitor student posture accuracy, and respond to student reviews.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex flex-wrap items-center gap-1.5 bg-sand-100 p-1.5 rounded-2xl border border-sand-200">
          {[
            { id: 'programs', label: 'Programs', icon: BookOpen },
            { id: 'students', label: 'Student Progress', icon: Users },
            { id: 'reviews', label: 'Student Reviews', icon: MessageSquare }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'programs' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-bold text-slate-900">Managed Yoga Programs ({programs.length})</h2>
            <button
              onClick={() => setShowProgForm(!showProgForm)}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Program</span>
            </button>
          </div>

          {/* Program Creation Form Modal/Card */}
          {showProgForm && (
            <div className="glass-card p-6 rounded-3xl space-y-4 border-2 border-amber-300 bg-amber-50/50">
              <h3 className="text-base font-serif font-bold text-slate-900">Create New Yoga Program</h3>
              
              <form onSubmit={handleCreateProgram} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Program Title</label>
                    <input
                      type="text"
                      value={progTitle}
                      onChange={(e) => setProgTitle(e.target.value)}
                      placeholder="e.g. 21-Day Vinyasa Core Ignition"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-sand-300 text-xs font-semibold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">YouTube Video Resource URL</label>
                    <div className="relative">
                      <Youtube className="w-4 h-4 text-rose-600 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={progYoutube}
                        onChange={(e) => setProgYoutube(e.target.value)}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-sand-300 text-xs font-semibold text-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Target Goal</label>
                    <select
                      value={progGoal}
                      onChange={(e) => setProgGoal(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-sand-300 text-xs font-semibold text-slate-800"
                    >
                      <option value="Flexibility">Flexibility</option>
                      <option value="Stress Relief">Stress Relief</option>
                      <option value="Core Strength">Core Strength</option>
                      <option value="Morning Energy">Morning Energy</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Duration (Minutes)</label>
                    <input
                      type="number"
                      value={progDur}
                      onChange={(e) => setProgDur(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-sand-300 text-xs font-semibold text-slate-800"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowProgForm(false)}
                    className="px-4 py-2 rounded-xl bg-sand-200 text-slate-700 font-bold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs shadow-md"
                  >
                    Save Program
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Program Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map(p => (
              <div key={p.id} className="glass-card p-6 rounded-3xl space-y-3 border border-sand-200 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                    {p.targetGoal}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">{p.totalDurationMinutes} mins</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-slate-900">{p.title}</h3>
                {p.youtubeVideoUrl && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-700 font-semibold bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                    <Youtube className="w-4 h-4 text-rose-600" />
                    <span className="line-clamp-1">{p.youtubeVideoUrl}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Student Progress Monitoring Tab */}
      {activeTab === 'students' && (
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-900">Enrolled Student Participation & AI Posture Monitor</h2>
            <p className="text-xs text-slate-500 mt-0.5">Real-time attendance, total practice minutes, and computer vision posture accuracy scores.</p>
          </div>

          <div className="space-y-4">
            {students.map(s => (
              <div key={s.id} className="p-5 rounded-2xl bg-sand-50 border border-sand-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-sage-700 text-white font-bold text-sm flex items-center justify-center">
                    {s.studentName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{s.studentName}</h3>
                    <p className="text-xs text-slate-500">{s.email} • Level: {s.experienceLevel}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Streak</span>
                    <span className="text-amber-600 font-bold">{s.streakDays} Days</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Total Practice</span>
                    <span className="text-slate-800 font-bold">{s.practiceMinutes} Mins</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Posture Accuracy</span>
                    <span className="text-emerald-700 font-bold">{s.averagePostureScore}% Score</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Reviews & Feedback Tab */}
      {activeTab === 'reviews' && (
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-900">Student Reviews & Trainer Responses</h2>
            <p className="text-xs text-slate-500 mt-0.5">Read student feedback and post certified instructor responses.</p>
          </div>

          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r.id} className="p-6 rounded-2xl bg-white border border-sand-200 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{r.studentName}</span>
                    <div className="flex text-amber-500 text-xs">
                      {"★".repeat(r.rating || 5)}
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Verified Class Student</span>
                </div>

                <p className="text-xs text-slate-700 italic">"{r.comment}"</p>

                {/* Trainer Response Display */}
                {r.trainerResponse ? (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                    <span className="font-bold text-amber-900 block text-[11px]">Instructor Elena Rostova Replied:</span>
                    <p>{r.trainerResponse}</p>
                  </div>
                ) : (
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={replyText[r.id] || ''}
                      onChange={(e) => setReplyText({ ...replyText, [r.id]: e.target.value })}
                      placeholder="Write response as instructor..."
                      className="flex-1 px-3.5 py-2 rounded-xl bg-sand-50 border border-sand-300 text-xs font-semibold text-slate-800"
                    />
                    <button
                      onClick={() => handleSendReply(r.id)}
                      className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </button>
                  </div>
                )}

              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
