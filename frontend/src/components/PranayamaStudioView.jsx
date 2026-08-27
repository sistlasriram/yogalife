import React, { useState, useEffect, useRef } from 'react';
import { 
  Wind, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Heart,
  Music,
  Sliders,
  CheckCircle2
} from 'lucide-react';

export default function PranayamaStudioView() {
  const [selectedTechnique, setSelectedTechnique] = useState('box');
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('Inhale'); // Inhale, Hold, Exhale, Rest
  const [phaseTimeLeft, setPhaseTimeLeft] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);
  
  // Ambient Sound Engine (Web Audio Synth)
  const [soundMode, setSoundMode] = useState('om'); // 'om', 'rain', 'bowl', 'none'
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);

  const techniques = {
    box: {
      name: 'Box Breathing (Samavritti)',
      desc: 'Equal duration 4s inhale, 4s hold, 4s exhale, 4s hold. Equalizes nervous system and sharpens mental focus.',
      timing: { Inhale: 4, Hold: 4, Exhale: 4, Rest: 4 }
    },
    relax: {
      name: '4-7-8 Relaxing Breath',
      desc: '4s inhale, 7s hold, 8s slow exhalation. Rapidly activates parasympathetic relaxation and lowers heart rate.',
      timing: { Inhale: 4, Hold: 7, Exhale: 8, Rest: 0 }
    },
    nadi: {
      name: 'Anulom Vilom (Nadi Shodhana)',
      desc: 'Alternate nostril breathing balancing solar (Pingala) and lunar (Ida) energy channels.',
      timing: { Inhale: 4, Hold: 4, Exhale: 6, Rest: 2 }
    },
    kapala: {
      name: 'Kapalabhati (Skull Shining)',
      desc: 'Energizing rapid abdominal exhalations for metabolic detox and abdominal tone.',
      timing: { Inhale: 2, Hold: 0, Exhale: 2, Rest: 0 }
    }
  };

  const currentTech = techniques[selectedTechnique];

  // Sound Synth Generator
  const toggleAmbientSound = (mode) => {
    setSoundMode(mode);
    if (mode === 'none') {
      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
        oscRef.current = null;
      }
      return;
    }

    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (mode === 'om') {
        osc.frequency.setValueAtTime(136.1, ctx.currentTime); // 136.1Hz Om Frequency
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
      } else if (mode === 'bowl') {
        osc.frequency.setValueAtTime(432, ctx.currentTime); // 432Hz Healing Frequency
        osc.type = 'triangle';
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
      } else {
        osc.frequency.setValueAtTime(528, ctx.currentTime); // 528Hz Solfeggio
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      oscRef.current = osc;
      gainRef.current = gain;
    } catch (e) {
      console.warn('Audio Synth not permitted without gesture', e);
    }
  };

  // Phase Timer Loop
  useEffect(() => {
    let timer = null;
    if (isActive) {
      timer = setInterval(() => {
        setPhaseTimeLeft(prev => {
          if (prev > 1) return prev - 1;

          // Transition to next phase in timing sequence
          const timing = currentTech.timing;
          if (phase === 'Inhale') {
            if (timing.Hold > 0) {
              setPhase('Hold');
              return timing.Hold;
            } else {
              setPhase('Exhale');
              return timing.Exhale;
            }
          } else if (phase === 'Hold') {
            setPhase('Exhale');
            return timing.Exhale;
          } else if (phase === 'Exhale') {
            if (timing.Rest > 0) {
              setPhase('Rest');
              return timing.Rest;
            } else {
              setCycleCount(c => c + 1);
              setPhase('Inhale');
              return timing.Inhale;
            }
          } else {
            setCycleCount(c => c + 1);
            setPhase('Inhale');
            return timing.Inhale;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phase, selectedTechnique, currentTech]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          <Wind className="w-3.5 h-3.5" />
          <span>Pranayama & Nervous System Regulation</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Interactive Guided Pranayama Studio
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Harmonize your prana (life-force energy) with rhythmic breath visualizers and calming audio frequencies.
        </p>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (1 Col): Technique Selection & Sound Controls */}
        <div className="space-y-6">
          
          <div className="glass-card p-6 rounded-3xl space-y-6">
            <h3 className="font-serif font-bold text-base text-slate-900 border-b border-sand-200 pb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-600" />
              <span>Select Technique</span>
            </h3>

            <div className="space-y-2.5">
              {Object.keys(techniques).map((key) => {
                const tech = techniques[key];
                const isSel = selectedTechnique === key;
                return (
                  <div
                    key={key}
                    onClick={() => {
                      setSelectedTechnique(key);
                      setIsActive(false);
                      setPhase('Inhale');
                      setPhaseTimeLeft(tech.timing.Inhale);
                      setCycleCount(0);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1 ${
                      isSel
                        ? 'bg-purple-50 border-purple-400 ring-2 ring-purple-500/20'
                        : 'bg-white border-sand-200 hover:bg-sand-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{tech.name}</div>
                    <div className="text-[11px] text-slate-500 line-clamp-2">{tech.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Soundscapes Control Panel */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
              <Music className="w-4 h-4 text-purple-600" />
              <span>Ambient Frequency Synth</span>
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => toggleAmbientSound('om')}
                className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                  soundMode === 'om' ? 'bg-purple-700 text-white border-purple-700' : 'bg-white text-slate-700 border-sand-300'
                }`}
              >
                136.1Hz Om Frequency
              </button>
              <button
                onClick={() => toggleAmbientSound('bowl')}
                className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                  soundMode === 'bowl' ? 'bg-purple-700 text-white border-purple-700' : 'bg-white text-slate-700 border-sand-300'
                }`}
              >
                432Hz Healing Tone
              </button>
              <button
                onClick={() => toggleAmbientSound('solfeggio')}
                className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                  soundMode === 'solfeggio' ? 'bg-purple-700 text-white border-purple-700' : 'bg-white text-slate-700 border-sand-300'
                }`}
              >
                528Hz Miracles
              </button>
              <button
                onClick={() => toggleAmbientSound('none')}
                className={`p-3 rounded-xl text-xs font-bold border transition-all ${
                  soundMode === 'none' ? 'bg-slate-700 text-white border-slate-700' : 'bg-white text-slate-700 border-sand-300'
                }`}
              >
                Mute Ambient
              </button>
            </div>
          </div>

        </div>

        {/* Right Column (2 Cols): Visualizer Breathing Circle */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="glass-card p-12 rounded-3xl flex flex-col items-center justify-center min-h-[460px] bg-gradient-to-b from-purple-900 via-slate-900 to-slate-950 text-white shadow-2xl relative overflow-hidden">
            
            {/* Glowing Background Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Glowing Breathing Circle Visualizer */}
            <div className="relative my-8 flex items-center justify-center">
              
              {/* Outer Pulsing Pulse Ring */}
              <div 
                className={`w-72 h-72 rounded-full border-2 border-purple-400/30 flex items-center justify-center transition-all duration-1000 ${
                  isActive && phase === 'Inhale' 
                    ? 'scale-125 bg-purple-500/20 border-purple-400' 
                    : isActive && phase === 'Hold'
                    ? 'scale-125 bg-amber-500/20 border-amber-400'
                    : 'scale-90 bg-purple-900/40 border-purple-600/40'
                }`}
              >
                {/* Inner Glow Core */}
                <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex flex-col items-center justify-center text-center p-4 shadow-2xl shadow-purple-500/40">
                  <span className="text-3xl font-extrabold font-mono text-white">
                    {phaseTimeLeft}s
                  </span>
                  <span className="text-xs font-bold text-purple-200 uppercase tracking-widest mt-1">
                    {phase}
                  </span>
                </div>

              </div>

            </div>

            {/* Current Phase Guidance Text */}
            <div className="text-center space-y-1 z-10">
              <h3 className="text-2xl font-serif font-bold text-white">
                {currentTech.name}
              </h3>
              <p className="text-xs text-purple-200 max-w-md">
                {phase === 'Inhale' && 'Deeply expand belly and chest with smooth rhythm.'}
                {phase === 'Hold' && 'Retain breath comfortably with soft jaw and shoulders.'}
                {phase === 'Exhale' && 'Gently release breath through nostrils, emptying lungs completely.'}
                {phase === 'Rest' && 'Pause softly before the next breath cycle.'}
              </p>
            </div>

            {/* Completed Cycles Tracker */}
            <div className="mt-6 flex items-center gap-6 z-10">
              <div className="text-center">
                <div className="text-xs text-purple-300">Completed Cycles</div>
                <div className="text-xl font-extrabold text-white">{cycleCount}</div>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center gap-4 z-10">
              <button
                onClick={() => setIsActive(!isActive)}
                className={`px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl flex items-center gap-2 transition-all ${
                  isActive 
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' 
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-slate-950" />}
                <span>{isActive ? 'Pause Pranayama' : 'Begin Breathing Session'}</span>
              </button>

              <button
                onClick={() => {
                  setIsActive(false);
                  setPhase('Inhale');
                  setPhaseTimeLeft(currentTech.timing.Inhale);
                  setCycleCount(0);
                }}
                className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
                title="Reset Session"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
