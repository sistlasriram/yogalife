import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Clock, 
  Sparkles, 
  Play, 
  Pause, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  RotateCcw,
  Sliders,
  Layers,
  Award
} from 'lucide-react';
import { api } from '../services/api';

export default function AiRoutineBuilderView() {
  const [goal, setGoal] = useState('Flexibility');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [duration, setDuration] = useState(15);
  const [focusArea, setFocusArea] = useState('Full Body');

  const [loading, setLoading] = useState(false);
  const [activeRoutine, setActiveRoutine] = useState(null);
  
  // Routine Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isCompleted, setIsCompleted] = useState(false);
  const [soundscape, setSoundscape] = useState('ambient'); // 'ambient', 'rain', 'bowls', 'none'

  const goals = ['Flexibility', 'Stress Relief', 'Weight Loss', 'Morning Energy', 'Sleep Prep'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
  const durations = [10, 15, 20, 30, 45];

  // Handle Routine Generation
  const handleGenerate = async () => {
    setLoading(true);
    setIsCompleted(false);
    setIsPlaying(false);
    try {
      const routine = await api.generateRoutine({
        targetGoal: goal,
        difficulty: difficulty,
        durationMinutes: duration,
        focusArea: focusArea
      });
      setActiveRoutine(routine);
      setCurrentStepIndex(0);
      if (routine.steps && routine.steps.length > 0) {
        setTimeLeft(routine.steps[0].durationSeconds || 60);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Timer Countdown Logic
  useEffect(() => {
    let interval = null;
    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isPlaying && timeLeft === 0) {
      // Step finished, go to next step or complete
      if (activeRoutine && currentStepIndex < activeRoutine.steps.length - 1) {
        const nextIdx = currentStepIndex + 1;
        setCurrentStepIndex(nextIdx);
        setTimeLeft(activeRoutine.steps[nextIdx].durationSeconds || 60);
      } else {
        setIsPlaying(false);
        setIsCompleted(true);
        // Log practice session to backend
        api.logSession({
          practiceMinutes: duration,
          mindfulnessMinutes: Math.round(duration * 0.4),
          caloriesBurned: duration * 8,
          averagePostureAccuracy: 95.0,
          moodRating: 'Energized',
          notes: `Completed ${activeRoutine?.title || 'AI Routine'}`
        });
      }
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeLeft, activeRoutine, currentStepIndex]);

  const handleNextStep = () => {
    if (activeRoutine && currentStepIndex < activeRoutine.steps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      setTimeLeft(activeRoutine.steps[nextIdx].durationSeconds || 60);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      setTimeLeft(activeRoutine.steps[prevIdx].durationSeconds || 60);
    }
  };

  const currentStep = activeRoutine?.steps?.[currentStepIndex] || null;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full border border-sage-200">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Generative Yogic Sequencing</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Personalized AI Flow Generator & Routine Player
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Craft custom Asana flows tailored to your specific wellness goal, physical intensity, and available time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (1 Col): AI Generator Form */}
        <div className="space-y-6">
          
          <div className="glass-card p-6 rounded-3xl space-y-6">
            <h3 className="font-serif font-bold text-base text-slate-900 border-b border-sand-200 pb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sage-600" />
              <span>Routine Customization</span>
            </h3>

            {/* Target Goal Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Target Wellness Goal</label>
              <div className="grid grid-cols-2 gap-2">
                {goals.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-left ${
                      goal === g
                        ? 'bg-sage-700 text-white border-sage-700 shadow-xs'
                        : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Picker */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Intensity Level</label>
              <div className="grid grid-cols-3 gap-2">
                {difficulties.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-center ${
                      difficulty === d
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Session Duration</label>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {durations.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setDuration(dur)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all border text-center ${
                      duration === dur
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                        : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
                    }`}
                  >
                    {dur}m
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sage-700 to-emerald-700 hover:from-sage-800 hover:to-emerald-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-sage-700/20 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span>Crafting AI Flow Sequence...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-300" />
                  <span>Generate AI Flow</span>
                </>
              )}
            </button>

          </div>

        </div>

        {/* Right Column (2 Cols): Interactive Player & Sequence Flow */}
        <div className="lg:col-span-2 space-y-6">
          
          {!activeRoutine ? (
            <div className="glass-card p-12 rounded-3xl text-center space-y-4 flex flex-col items-center justify-center min-h-[380px]">
              <div className="w-16 h-16 rounded-full bg-sage-50 text-sage-600 flex items-center justify-center text-3xl">
                🧘‍♀️
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-800">Ready to Generate Your Custom Flow</h3>
              <p className="text-xs text-slate-500 max-w-md leading-relaxed">
                Select your desired goal, difficulty, and duration on the left, then click "Generate AI Flow" to begin your interactive practice.
              </p>
            </div>
          ) : isCompleted ? (
            <div className="glass-card p-12 rounded-3xl text-center space-y-6 flex flex-col items-center justify-center min-h-[380px] bg-gradient-to-tr from-emerald-50 to-sage-50 border border-emerald-200">
              <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-emerald-950">Namaste! Practice Complete!</h3>
                <p className="text-xs text-emerald-800 mt-1">
                  You finished <span className="font-bold">{activeRoutine.title}</span> ({duration} minutes).
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setCurrentStepIndex(0);
                    setIsCompleted(false);
                    if (activeRoutine.steps.length > 0) setTimeLeft(activeRoutine.steps[0].durationSeconds);
                  }}
                  className="px-6 py-3 rounded-xl bg-sage-700 text-white font-bold text-xs flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Repeat Practice</span>
                </button>
              </div>
            </div>
          ) : (
            /* Active Interactive Routine Player */
            <div className="space-y-6">
              
              {/* Routine Header Details */}
              <div className="glass-card p-6 rounded-3xl flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-slate-900">{activeRoutine.title}</h2>
                  <p className="text-xs text-slate-500">{activeRoutine.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-sand-100 text-slate-700 text-xs font-semibold">
                    Step {currentStepIndex + 1} of {activeRoutine.steps?.length || 1}
                  </span>
                </div>
              </div>

              {/* Player Stage Card */}
              <div className="glass-card p-8 rounded-3xl space-y-6 bg-gradient-to-b from-white to-sand-50 border border-sand-200 shadow-xl">
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  
                  {/* Asana Icon / Illustration */}
                  <div className="w-32 h-32 rounded-3xl bg-sage-100/80 border border-sage-200 flex flex-col items-center justify-center text-slate-800 shadow-inner">
                    <span className="text-6xl">🧘‍♀️</span>
                  </div>

                  {/* Pose Details */}
                  <div className="flex-1 text-center sm:text-left space-y-1">
                    <span className="text-xs font-bold text-sage-600 uppercase tracking-wider">Current Posture</span>
                    <h3 className="text-2xl font-serif font-bold text-slate-900">
                      {currentStep?.asana?.englishName || 'Pose Hold'}
                    </h3>
                    <p className="text-xs text-slate-500 italic">
                      {currentStep?.asana?.sanskritName}
                    </p>
                    <p className="text-xs text-slate-600 pt-2 leading-relaxed font-medium">
                      {currentStep?.stepNotes || currentStep?.asana?.alignmentCues}
                    </p>
                  </div>

                  {/* Giant Countdown Clock */}
                  <div className="w-28 h-28 rounded-full border-4 border-sage-600 bg-white flex flex-col items-center justify-center shadow-lg">
                    <span className="text-3xl font-extrabold text-slate-900 font-mono">
                      {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] font-bold text-sage-700 uppercase">Remaining</span>
                  </div>

                </div>

                {/* Player Controls Bar */}
                <div className="pt-6 border-t border-sand-200 flex items-center justify-between">
                  
                  <button
                    onClick={handlePrevStep}
                    disabled={currentStepIndex === 0}
                    className="px-4 py-2.5 rounded-xl bg-sand-100 hover:bg-sand-200 disabled:opacity-30 text-xs font-bold text-slate-700 transition-all"
                  >
                    Previous Pose
                  </button>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-transform hover:scale-105 ${
                      isPlaying ? 'bg-amber-600' : 'bg-sage-700'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                  </button>

                  <button
                    onClick={handleNextStep}
                    disabled={currentStepIndex >= (activeRoutine.steps?.length || 1) - 1}
                    className="px-4 py-2.5 rounded-xl bg-sand-100 hover:bg-sand-200 disabled:opacity-30 text-xs font-bold text-slate-700 transition-all flex items-center gap-1"
                  >
                    <span>Next Pose</span>
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>

                </div>

              </div>

              {/* Full Sequence Timeline List */}
              <div className="glass-card p-6 rounded-3xl space-y-4">
                <h3 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sage-600" />
                  <span>Routine Sequence Blueprint</span>
                </h3>

                <div className="space-y-2">
                  {activeRoutine.steps?.map((step, idx) => {
                    const isCurrent = idx === currentStepIndex;
                    const isDone = idx < currentStepIndex;
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          setCurrentStepIndex(idx);
                          setTimeLeft(step.durationSeconds || 60);
                        }}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          isCurrent
                            ? 'bg-sage-50 border-sage-400 ring-2 ring-sage-500/20'
                            : isDone
                            ? 'bg-sand-50 border-sand-200 opacity-60'
                            : 'bg-white border-sand-200 hover:bg-sand-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold ${
                            isCurrent ? 'bg-sage-700 text-white' : 'bg-sand-200 text-slate-700'
                          }`}>
                            {idx + 1}
                          </span>
                          <div>
                            <div className="text-xs font-bold text-slate-900">
                              {step.asana?.englishName || `Pose ${idx + 1}`}
                            </div>
                            <div className="text-[11px] text-slate-500">{step.asana?.sanskritName}</div>
                          </div>
                        </div>

                        <span className="text-xs font-semibold text-slate-600 font-mono">
                          {step.durationSeconds}s
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
