import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Play, 
  CheckCircle2, 
  Flame, 
  Droplets, 
  HeartPulse, 
  TrendingUp, 
  Calendar, 
  ArrowRight,
  Award,
  Wind,
  Plus,
  Utensils
} from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function DashboardView({ setActiveTab }) {
  const { addToast } = useToast() || { addToast: () => {} };
  const [hydrationCount, setHydrationCount] = useState(5);
  const [mealInput, setMealInput] = useState('');
  const [loggedMeals, setLoggedMeals] = useState([
    { name: 'Warm Organic Kitchari', calories: 340, time: '08:30 AM' },
    { name: 'Sattvic Green Detox Juice', calories: 120, time: '01:15 PM' }
  ]);

  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [wellnessGoal, setWellnessGoal] = useState('Stress Relief & Flexibility');
  const [dailyPlan, setDailyPlan] = useState(null);
  const [loadingPlan, setLoadingPlan] = useState(false);

  // Fetch dynamic real plan from backend REST API
  useEffect(() => {
    fetchPersonalizedPlan();
  }, [experienceLevel, wellnessGoal]);

  const fetchPersonalizedPlan = async () => {
    setLoadingPlan(true);
    try {
      const plan = await api.generatePlan(experienceLevel, wellnessGoal, 25);
      setDailyPlan(plan);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPlan(false);
    }
  };

  const handleLogWater = async () => {
    const newCount = Math.min(hydrationCount + 1, 8);
    setHydrationCount(newCount);
    try {
      await api.logWater(1, newCount);
      if (addToast) addToast(`Hydration logged! ${newCount}/8 glasses completed (${(newCount * 0.25).toFixed(2)}L)`, 'success');
    } catch (err) {
      if (addToast) addToast('Hydration logged locally', 'info');
    }
  };

  const handleLogMeal = async (e) => {
    e.preventDefault();
    if (!mealInput.trim()) return;
    const newMeal = { name: mealInput, calories: 280, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setLoggedMeals(prev => [newMeal, ...prev]);
    const inputVal = mealInput;
    setMealInput('');
    try {
      await api.logMeal(inputVal, 280);
      if (addToast) addToast(`Logged meal: ${inputVal}`, 'success');
    } catch (err) {
      if (addToast) addToast(`Logged meal: ${inputVal}`, 'info');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sage-900 via-emerald-800 to-teal-900 p-8 sm:p-10 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold backdrop-blur-md border border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Powered Wellness Engine Live</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-sand-50">
            Welcome Back, Aria
          </h1>

          <p className="text-sand-200 text-sm sm:text-base leading-relaxed">
            "Yoga is the journey of the self, through the self, to the self." Your daily plan is optimized for <span className="text-emerald-300 font-semibold">{wellnessGoal}</span>.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setActiveTab('pose-coach')}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-sage-900 font-bold text-xs hover:bg-sand-100 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              <Play className="w-4 h-4 fill-sage-900" />
              <span>Launch Live Pose Coach</span>
            </button>

            <button
              onClick={() => setActiveTab('pranayama')}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-700/60 hover:bg-emerald-600/80 text-white font-bold text-xs backdrop-blur-md transition-all border border-emerald-500/30"
            >
              <Wind className="w-4 h-4" />
              <span>Pranayama Studio</span>
            </button>
          </div>
        </div>
      </section>

      {/* Profile Goal Selector & Target Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Metric Card 1: Streak */}
        <div className="glass-card p-5 rounded-2xl border border-sand-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Practice Streak</span>
            <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-1">
              <span>7</span>
              <span className="text-xs font-normal text-slate-400">Days</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Flame className="w-6 h-6 fill-amber-500" />
          </div>
        </div>

        {/* Metric Card 2: Posture Score */}
        <div className="glass-card p-5 rounded-2xl border border-sand-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Avg Posture Score</span>
            <div className="text-2xl font-bold text-emerald-700 flex items-baseline gap-1">
              <span>94.2%</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <HeartPulse className="w-6 h-6" />
          </div>
        </div>

        {/* Metric Card 3: Hydration */}
        <div className="glass-card p-5 rounded-2xl border border-sand-200 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-medium">Daily Water Log</span>
            <div className="text-2xl font-bold text-blue-700 flex items-baseline gap-1">
              <span>{hydrationCount}/8</span>
              <span className="text-xs font-normal text-slate-400">Glasses</span>
            </div>
          </div>
          <button 
            onClick={handleLogWater}
            className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors flex items-center justify-center font-bold"
            title="Click to log +1 glass of water"
          >
            <Droplets className="w-6 h-6 fill-blue-500" />
          </button>
        </div>

        {/* Metric Card 4: Level Selector */}
        <div className="glass-card p-5 rounded-2xl border border-sand-200 space-y-2">
          <span className="text-xs text-slate-500 font-medium">Yoga Level</span>
          <select
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

      </div>

      {/* Main Grid: Active Daily Schedule & Sattvic Meal Logger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Schedule (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">Today's Real Active Plan</h2>
              <p className="text-xs text-slate-500">Generated live via Spring Boot REST Service for {experienceLevel} level</p>
            </div>
            <button 
              onClick={() => setActiveTab('routine-builder')}
              className="text-xs font-bold text-sage-700 hover:text-sage-900 flex items-center gap-1"
            >
              <span>Build Custom Routine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {loadingPlan ? (
            <div className="glass-card p-12 rounded-3xl text-center space-y-3 border border-sand-200">
              <div className="w-8 h-8 border-4 border-sage-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-500">Generating dynamic daily plan...</p>
            </div>
          ) : (
            <div className="space-y-3">
              {dailyPlan?.schedule ? (
                dailyPlan.schedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-card p-5 rounded-2xl border border-sand-200 hover:border-emerald-300 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-sage-50 text-sage-700 font-bold text-xs flex flex-col items-center justify-center">
                        <span>{item.time.split(' ')[0]}</span>
                        <span className="text-[9px] uppercase text-sage-500">{item.time.split(' ')[1]}</span>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{item.title}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                          <span className="px-2 py-0.5 rounded-full bg-sand-100 text-slate-600 font-medium">{item.type}</span>
                          <span>•</span>
                          <span>{item.duration}</span>
                          <span>•</span>
                          <span className="text-emerald-700 font-semibold">{item.focus}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (item.type === 'Yoga') setActiveTab('pose-coach');
                        else if (item.type === 'Breathwork') setActiveTab('pranayama');
                        else setActiveTab('asana-library');
                      }}
                      className="px-4 py-2 rounded-xl bg-sage-700 hover:bg-sage-800 text-white font-bold text-xs shadow-sm transition-all"
                    >
                      Start Task
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-slate-400">No active tasks available</div>
              )}
            </div>
          )}
        </div>

        {/* Sattvic Nutrition & Meal Diary Sidebar (1 Col) */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl border border-sand-200 space-y-5">
            <div className="flex items-center justify-between border-b border-sand-200 pb-4">
              <div className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-emerald-600" />
                <h3 className="font-serif font-bold text-slate-900 text-lg">Sattvic Food Diary</h3>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                REST API LOGGED
              </span>
            </div>

            {/* Quick Log Form */}
            <form onSubmit={handleLogMeal} className="flex gap-2">
              <input
                type="text"
                value={mealInput}
                onChange={(e) => setMealInput(e.target.value)}
                placeholder="Log meal (e.g. Avocado Toast)..."
                className="flex-1 bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-xs flex items-center justify-center shadow-xs"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {/* Meal List */}
            <div className="space-y-3">
              {loggedMeals.map((meal, index) => (
                <div key={index} className="p-3 rounded-xl bg-sand-50 border border-sand-200 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-800">{meal.name}</div>
                    <div className="text-[10px] text-slate-400">{meal.time}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                    {meal.calories} kcal
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveTab('nutrition')}
              className="w-full py-2.5 rounded-xl border border-sand-300 text-slate-700 font-bold text-xs hover:bg-sand-100 transition-colors"
            >
              Open Full Nutrition Module
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
