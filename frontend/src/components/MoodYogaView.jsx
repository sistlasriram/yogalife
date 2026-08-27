import React, { useState } from 'react';
import { 
  Smile, 
  Frown, 
  Zap, 
  Moon, 
  Wind, 
  Sparkles, 
  Play, 
  Clock, 
  Heart,
  Sun
} from 'lucide-react';
import { api } from '../services/api';

export default function MoodYogaView() {
  const [selectedMood, setSelectedMood] = useState('Stressed');

  const moods = [
    { id: 'Stressed', label: 'Stressed & Anxious', icon: Frown, color: 'bg-rose-50 text-rose-700 border-rose-200' },
    { id: 'Tired', label: 'Tired & Low Energy', icon: Moon, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { id: 'Energetic', label: 'Energetic & Motivated', icon: Zap, color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: 'Relaxed', label: 'Calm & Grounded', icon: Smile, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { id: 'LowMood', label: 'Low Mood & Gloomy', icon: Sun, color: 'bg-purple-50 text-purple-700 border-purple-200' }
  ];

  const moodRecommendations = {
    Stressed: [
      { title: "Nadi Shodhana Pranayama & Yin Floor Stretches", duration: "15 mins", category: "Yin & Breathwork", description: "Alternate nostril breathing to balance sympathetic and parasympathetic nervous system." },
      { title: "Deep Restorative Child's Pose & Leg-Up-The-Wall", duration: "20 mins", category: "Restorative Yoga", description: "Passive inversion that decompresses the lumbar spine and lowers cortisol levels." }
    ],
    Tired: [
      { title: "Gentle Morning Spine Awakening", duration: "10 mins", category: "Gentle Hatha", description: "Light Cat-Cow and side body lengtheners to gently revive circulation without exhaustion." },
      { title: "Sun Salutation A (Surya Namaskar)", duration: "12 mins", category: "Vinyasa", description: "Rhythmic movement synchronized with breath to spark prana energy." }
    ],
    Energetic: [
      { title: "Power Vinyasa Arm Balances & Core Ignition", duration: "30 mins", category: "Power Yoga", description: "Challenging flow with Crow Pose (Bakasana) and Plank variations." },
      { title: "Ashtanga Primary Series Standing Sequence", duration: "45 mins", category: "Ashtanga", description: "Traditional structured sequence building stamina, leg strength, and intense focus." }
    ],
    Relaxed: [
      { title: "528Hz Solfeggio Sound Meditation & Shavasana", duration: "25 mins", category: "Meditation", description: "Deep meditative rest anchored with healing Solfeggio sound frequency." }
    ],
    LowMood: [
      { title: "Heart-Opening Camel & Bridge Backbends", duration: "18 mins", category: "Hatha Yoga", description: "Open thoracic cage and chest to uplift mood and stimulate emotional releasing." }
    ]
  };

  const currentRecs = moodRecommendations[selectedMood] || moodRecommendations.Stressed;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
          <Heart className="w-3.5 h-3.5 text-indigo-600" />
          <span>Mood-Based Adaptive Wellness</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          How Are You Feeling Right Now?
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Select your current emotional or physical state to receive personalized yoga, pranayama, and meditation routines tailored to balance your mind.
        </p>
      </div>

      {/* Mood Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {moods.map((m) => {
          const Icon = m.icon;
          const isSelected = selectedMood === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setSelectedMood(m.id)}
              className={`p-5 rounded-3xl border text-center flex flex-col items-center justify-center gap-2 transition-all ${
                isSelected
                  ? `${m.color} ring-2 ring-indigo-500 shadow-md font-bold`
                  : 'bg-white text-slate-700 border-sand-200 hover:bg-sand-50 font-semibold'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs">{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Recommended Routines Grid */}
      <div className="glass-card p-8 rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-slate-900">
            Recommended Practice for <span className="text-indigo-700">{selectedMood}</span> State
          </h2>
          <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
            {currentRecs.length} Practices Curated
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentRecs.map((rec, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-sand-50 border border-sand-200 space-y-3 hover:border-indigo-300 transition-all flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                    {rec.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{rec.duration}</span>
                  </div>
                </div>

                <h3 className="text-base font-serif font-bold text-slate-900">{rec.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{rec.description}</p>
              </div>

              <button className="w-full mt-3 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs">
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Begin Practice Now</span>
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
