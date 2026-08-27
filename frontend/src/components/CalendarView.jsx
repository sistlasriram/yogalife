import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  RefreshCw,
  Plus,
  Filter,
  X
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function CalendarView() {
  const { addToast } = useToast() || { addToast: () => {} };
  const [currentMonth, setCurrentMonth] = useState('August 2026');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Interactive Events State
  const [events, setEvents] = useState([
    { id: 1, day: 24, title: "Sunrise Vinyasa Flow", type: "Yoga", time: "07:00 AM", status: "COMPLETED" },
    { id: 2, day: 25, title: "Nadi Shodhana Pranayama", type: "Breathwork", time: "08:00 AM", status: "COMPLETED" },
    { id: 3, day: 26, title: "Core Power Inversions", type: "Yoga", time: "07:30 AM", status: "MISSED" },
    { id: 4, day: 27, title: "Sunset Yin & Sound Sanctuary", type: "Live Class", time: "06:30 PM", status: "SCHEDULED" },
    { id: 5, day: 29, title: "Restorative Nidra Recovery", type: "Meditation", time: "08:30 PM", status: "SCHEDULED" }
  ]);

  // Modal State for Scheduling a New Session
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState(27);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('Yoga');
  const [newTime, setNewTime] = useState('07:00 AM');

  const handleDayClick = (dayNum) => {
    setSelectedDay(dayNum);
    setShowScheduleModal(true);
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newEvent = {
      id: Date.now(),
      day: selectedDay,
      title: newTitle,
      type: newType,
      time: newTime,
      status: 'SCHEDULED'
    };

    setEvents(prev => [...prev, newEvent]);
    if (addToast) addToast(`Scheduled "${newTitle}" for Aug ${selectedDay} at ${newTime}`, 'success');
    setNewTitle('');
    setShowScheduleModal(false);
  };

  const handleRecoverSession = (eventId) => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, status: 'SCHEDULED', title: `${e.title} (Catch-Up)` } : e));
    if (addToast) addToast('Missed session recovered & rescheduled for today!', 'success');
  };

  const missedEvent = events.find(e => e.status === 'MISSED');

  const filteredEvents = statusFilter === 'ALL'
    ? events
    : events.filter(e => e.status === statusFilter);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          <CalendarIcon className="w-3.5 h-3.5 text-amber-600" />
          <span>Real Interactive Yoga Calendar</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Smart Practice Schedule & AI Recovery
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Click any date to schedule live sessions, track completed workouts, and recover missed practices intelligently.
        </p>
      </div>

      {/* Missed Session Recovery Recommendation */}
      {missedEvent && (
        <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500 text-white shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-950">AI Recovery Recommendation</h3>
              <p className="text-xs text-amber-900">
                You missed <span className="font-bold">"{missedEvent.title}"</span> on Aug {missedEvent.day}. Reschedule a 10-minute catch-up flow to protect your 7-day streak!
              </p>
            </div>
          </div>
          <button
            onClick={() => handleRecoverSession(missedEvent.id)}
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 whitespace-nowrap shadow-xs transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Recover & Reschedule</span>
          </button>
        </div>
      )}

      {/* Interactive Calendar Controls & Grid */}
      <div className="glass-card p-8 rounded-3xl space-y-6">
        
        {/* Month Navigation & Status Filter Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-sand-200 pb-5">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-serif font-bold text-slate-900">{currentMonth}</h2>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setCurrentMonth(currentMonth === 'August 2026' ? 'July 2026' : 'August 2026')}
                className="p-2 rounded-xl bg-sand-100 hover:bg-sand-200 text-slate-700 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setCurrentMonth(currentMonth === 'August 2026' ? 'September 2026' : 'August 2026')}
                className="p-2 rounded-xl bg-sand-100 hover:bg-sand-200 text-slate-700 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {['ALL', 'COMPLETED', 'SCHEDULED', 'MISSED'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                  statusFilter === st
                    ? 'bg-sage-700 text-white border-sage-700'
                    : 'bg-white text-slate-600 border-sand-200 hover:bg-sand-50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-500 pb-2">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>

        {/* Calendar Days Grid */}
        <div className="grid grid-cols-7 gap-3">
          {Array.from({ length: 31 }).map((_, i) => {
            const dayNum = i + 1;
            const dayEvents = filteredEvents.filter(e => e.day === dayNum);
            const isToday = dayNum === 27;

            return (
              <div 
                key={dayNum}
                onClick={() => handleDayClick(dayNum)}
                className={`min-h-[95px] p-2.5 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer group ${
                  isToday 
                    ? 'ring-2 ring-sage-600 bg-emerald-50/40 border-sage-300' 
                    : dayEvents.length > 0 
                    ? 'bg-white border-sand-300 shadow-2xs hover:border-sage-400' 
                    : 'bg-sand-50/50 border-sand-200 hover:bg-white hover:border-sand-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isToday ? 'text-emerald-800' : 'text-slate-700'}`}>
                    {dayNum} {isToday && '• Today'}
                  </span>
                  <Plus className="w-3 h-3 text-slate-300 group-hover:text-sage-600 transition-colors" />
                </div>

                {/* Event Cards on Day */}
                <div className="space-y-1 mt-1">
                  {dayEvents.map((ev) => (
                    <div 
                      key={ev.id} 
                      className={`p-1.5 rounded-lg border text-[9px] font-bold leading-tight ${
                        ev.status === 'COMPLETED'
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-200'
                          : ev.status === 'MISSED'
                          ? 'bg-amber-100 text-amber-900 border-amber-200'
                          : 'bg-indigo-100 text-indigo-900 border-indigo-200'
                      }`}
                    >
                      <div className="line-clamp-1">{ev.title}</div>
                      <div className="text-[8px] opacity-75 font-normal">{ev.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Schedule Task Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card p-6 rounded-3xl max-w-md w-full space-y-5 bg-white border border-sand-300 animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <h3 className="text-lg font-serif font-bold text-slate-900">
                Schedule Task for August {selectedDay}, 2026
              </h3>
              <button onClick={() => setShowScheduleModal(false)} className="p-1 rounded-lg hover:bg-sand-100">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleScheduleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Session Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Vinyasa Core & Hip Opener"
                  className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sage-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Session Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
                  >
                    <option value="Yoga">Yoga Session</option>
                    <option value="Breathwork">Pranayama Breathwork</option>
                    <option value="Live Class">Live Studio Workshop</option>
                    <option value="Meditation">Guided Meditation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Time</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full bg-sand-50 border border-sand-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 rounded-xl bg-sand-100 text-slate-600 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sage-700 hover:bg-sage-800 text-white font-bold text-xs shadow-md"
                >
                  Confirm Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
