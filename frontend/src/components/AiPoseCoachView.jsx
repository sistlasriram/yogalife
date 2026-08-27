import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Camera, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Sliders, 
  Video, 
  Award,
  Play,
  Pause,
  Info
} from 'lucide-react';
import { api } from '../services/api';

export default function AiPoseCoachView() {
  const [selectedAsana, setSelectedAsana] = useState('virabhadrasana_2');
  const [asanas, setAsanas] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Simulated joint angles for interactive testing
  const [hipAngle, setHipAngle] = useState(110);
  const [kneeAngle, setKneeAngle] = useState(95);
  const [spineAngle, setSpineAngle] = useState(175);
  
  const [evaluation, setEvaluation] = useState({
    accuracyScore: 92.5,
    statusLabel: 'Great Alignment',
    correctionCues: ['Stack front knee directly over ankle', 'Keep arms extended parallel to floor'],
    audioInstruction: 'Hold your stance firmly. Gaze smoothly past your front fingertips.',
    isPoseHeldCorrectly: true
  });

  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [holdTime, setHoldTime] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const canvasRef = useRef(null);

  // Load pose library from API
  useEffect(() => {
    async function loadAsanas() {
      try {
        const data = await api.getAsanas();
        setAsanas(data);
        if (data.length > 0) {
          const current = data.find(a => a.code === selectedAsana) || data[0];
          setHipAngle(current.targetHipAngle || 120);
          setKneeAngle(current.targetKneeAngle || 90);
          setSpineAngle(current.targetSpineAngle || 180);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadAsanas();
  }, []);

  // Evaluate pose whenever angles change
  useEffect(() => {
    async function runEval() {
      const res = await api.evaluatePose({
        asanaCode: selectedAsana,
        currentHipAngle: hipAngle,
        currentKneeAngle: kneeAngle,
        currentSpineAngle: spineAngle,
        userExperienceLevel: 'Intermediate'
      });
      setEvaluation(res);
    }
    runEval();
  }, [selectedAsana, hipAngle, kneeAngle, spineAngle]);

  // Pose hold timer
  useEffect(() => {
    let interval = null;
    if (isHolding) {
      interval = setInterval(() => {
        setHoldTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isHolding]);

  // Draw skeletal pose on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear background
    ctx.clearRect(0, 0, width, height);

    // Dark sleek gradient background for vision feed
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#0F172A');
    bgGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Grid pattern simulation
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Dynamic Joint Landmarks calculation based on angles
    const headX = width / 2;
    const headY = 100;
    
    // Spine vector
    const spineLength = 120;
    const spineRad = ((180 - spineAngle) * Math.PI) / 180;
    const hipX = headX + Math.sin(spineRad) * 40;
    const hipY = headY + spineLength;

    // Knee & Foot vectors based on kneeAngle
    const kneeRad = ((180 - kneeAngle) * Math.PI) / 180;
    const leftKneeX = hipX - 70;
    const leftKneeY = hipY + 90;
    const leftAnkleX = leftKneeX - Math.sin(kneeRad) * 60;
    const leftAnkleY = leftKneeY + 70;

    const rightKneeX = hipX + 70;
    const rightKneeY = hipY + 90;
    const rightAnkleX = rightKneeX + 60;
    const rightAnkleY = rightKneeY + 70;

    // Arms vector based on Warrior/Asana posture
    const leftShoulderX = headX - 30;
    const leftShoulderY = headY + 40;
    const rightShoulderX = headX + 30;
    const rightShoulderY = headY + 40;

    const leftHandX = leftShoulderX - 90;
    const leftHandY = leftShoulderY + Math.sin(spineRad) * 20;
    const rightHandX = rightShoulderX + 90;
    const rightHandY = rightShoulderY - Math.sin(spineRad) * 20;

    // Skeleton Bone Colors based on posture score
    const isGood = evaluation.accuracyScore >= 75;
    const boneColor = isGood ? '#10B981' : '#F59E0B'; // Emerald vs Amber
    const jointColor = isGood ? '#34D399' : '#FBBF24';

    // Draw Skeleton Lines
    ctx.lineWidth = 6;
    ctx.strokeStyle = boneColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawLine = (x1, y1, x2, y2) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    // Spine
    drawLine(headX, headY + 20, hipX, hipY);
    // Shoulders
    drawLine(leftShoulderX, leftShoulderY, rightShoulderX, rightShoulderY);
    // Arms
    drawLine(leftShoulderX, leftShoulderY, leftHandX, leftHandY);
    drawLine(rightShoulderX, rightShoulderY, rightHandX, rightHandY);
    // Hips
    drawLine(hipX - 25, hipY, hipX + 25, hipY);
    // Legs
    drawLine(hipX - 25, hipY, leftKneeX, leftKneeY);
    drawLine(leftKneeX, leftKneeY, leftAnkleX, leftAnkleY);
    drawLine(hipX + 25, hipY, rightKneeX, rightKneeY);
    drawLine(rightKneeX, rightKneeY, rightAnkleX, rightAnkleY);

    // Draw Joint Dots & Angle Overlays
    const drawJoint = (x, y, radius = 8) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = jointColor;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();
    };

    drawJoint(headX, headY, 16); // Head
    drawJoint(leftShoulderX, leftShoulderY);
    drawJoint(rightShoulderX, rightShoulderY);
    drawJoint(leftHandX, leftHandY);
    drawJoint(rightHandX, rightHandY);
    drawJoint(hipX, hipY);
    drawJoint(leftKneeX, leftKneeY);
    drawJoint(rightKneeX, rightKneeY);
    drawJoint(leftAnkleX, leftAnkleY);
    drawJoint(rightAnkleX, rightAnkleY);

    // Draw Angle Arc Badges on Canvas
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(`Knee: ${kneeAngle}°`, leftKneeX - 45, leftKneeY);
    ctx.fillText(`Hip: ${hipAngle}°`, hipX - 25, hipY - 15);
    ctx.fillText(`Spine: ${spineAngle}°`, headX + 15, headY + 35);

  }, [selectedAsana, hipAngle, kneeAngle, spineAngle, evaluation]);

  // Speak audio cue simulator
  const handleSpeakCue = () => {
    if ('speechSynthesis' in window && isAudioEnabled) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(evaluation.audioInstruction);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAsanaChange = (e) => {
    const code = e.target.value;
    setSelectedAsana(code);
    const found = asanas.find(a => a.code === code);
    if (found) {
      setHipAngle(found.targetHipAngle || 120);
      setKneeAngle(found.targetKneeAngle || 90);
      setSpineAngle(found.targetSpineAngle || 180);
    }
  };

  const currentAsanaObj = asanas.find(a => a.code === selectedAsana) || {
    englishName: 'Warrior II',
    sanskritName: 'Virabhadrasana II',
    alignmentCues: 'Front knee at 90 degrees over ankle, gaze over front fingertips.'
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Title & Asana Selector Header */}
      <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-sage-600 bg-sage-50 px-3 py-1 rounded-full border border-sage-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Computer Vision & Pose Analysis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-2">
            AI Live Pose Coach & Feedback
          </h1>
          <p className="text-xs text-slate-500">
            Real-time skeletal joint angle tracking and verbal posture cue correction.
          </p>
        </div>

        {/* Pose Selection Dropdown */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <label className="text-xs font-bold text-slate-700 whitespace-nowrap">Target Asana:</label>
          <select
            value={selectedAsana}
            onChange={handleAsanaChange}
            className="w-full md:w-64 px-4 py-2.5 rounded-xl bg-white border border-sand-300 font-semibold text-xs text-slate-800 shadow-xs focus:ring-2 focus:ring-sage-500 focus:outline-none"
          >
            {asanas.map((a) => (
              <option key={a.code} value={a.code}>
                {a.englishName} ({a.sanskritName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Vision Workspace & Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Live Camera Canvas Viewport */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-slate-800">
            
            {/* Top Viewport Overlay HUD */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold border border-white/10 pointer-events-auto">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>AI Vision Active</span>
              </div>

              {/* Hold Timer */}
              <div className="flex items-center gap-3 pointer-events-auto">
                <button
                  onClick={() => setIsHolding(!isHolding)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                    isHolding 
                      ? 'bg-amber-500 text-white' 
                      : 'bg-white/20 backdrop-blur-md text-white border border-white/20 hover:bg-white/30'
                  }`}
                >
                  {isHolding ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isHolding ? `Holding: ${holdTime}s` : 'Start Hold Timer'}</span>
                </button>

                <button
                  onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                  className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-all border border-white/20"
                  title={isAudioEnabled ? 'Disable Voice Coach' : 'Enable Voice Coach'}
                >
                  {isAudioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-300" />}
                </button>
              </div>

            </div>

            {/* Canvas Viewport */}
            <canvas
              ref={canvasRef}
              width={640}
              height={440}
              className="w-full h-[400px] sm:h-[440px] object-cover block"
            />

            {/* Bottom HUD: Live Posture Score Bar */}
            <div className="absolute bottom-4 left-4 right-4 z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-lg ${
                  evaluation.accuracyScore >= 90
                    ? 'bg-emerald-500 text-white'
                    : evaluation.accuracyScore >= 75
                    ? 'bg-amber-500 text-white'
                    : 'bg-rose-500 text-white'
                }`}>
                  {evaluation.accuracyScore}%
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Alignment Status</div>
                  <div className="text-base font-bold text-white flex items-center gap-2">
                    <span>{evaluation.statusLabel}</span>
                    {evaluation.isPoseHeldCorrectly && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                </div>
              </div>

              <button
                onClick={handleSpeakCue}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Volume2 className="w-4 h-4" />
                <span>Hear Voice Cue</span>
              </button>

            </div>

          </div>

          {/* Alignment Correction Cues Card */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Real-Time AI Alignment Feedback</span>
            </h3>

            <div className="space-y-2.5">
              {evaluation.correctionCues.map((cue, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs font-semibold text-emerald-900 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>{cue}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (1 Col): Interactive Joint Angle Sliders & Asana Info */}
        <div className="space-y-6">
          
          {/* Interactive Joint Angle Tester */}
          <div className="glass-card p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-sand-200 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-sage-600" />
                <h3 className="font-serif font-bold text-base text-slate-900">Interactive Joint Angles</h3>
              </div>
              <button 
                onClick={() => {
                  const target = asanas.find(a => a.code === selectedAsana);
                  if (target) {
                    setHipAngle(target.targetHipAngle || 120);
                    setKneeAngle(target.targetKneeAngle || 90);
                    setSpineAngle(target.targetSpineAngle || 180);
                  }
                }}
                className="text-[11px] font-bold text-sage-700 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Ideal</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Adjust joint angles below to simulate pose variations and test real-time AI accuracy scoring:
            </p>

            {/* Knee Angle Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>Front Knee Bend Angle</span>
                <span className="text-sage-700">{kneeAngle}°</span>
              </div>
              <input
                type="range"
                min="45"
                max="180"
                value={kneeAngle}
                onChange={(e) => setKneeAngle(Number(e.target.value))}
                className="w-full accent-sage-600 bg-sand-200 rounded-lg h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Deep Bend (45°)</span>
                <span>Ideal (90°)</span>
                <span>Straight (180°)</span>
              </div>
            </div>

            {/* Hip Angle Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>Hip Flexion Angle</span>
                <span className="text-sage-700">{hipAngle}°</span>
              </div>
              <input
                type="range"
                min="60"
                max="180"
                value={hipAngle}
                onChange={(e) => setHipAngle(Number(e.target.value))}
                className="w-full accent-sage-600 bg-sand-200 rounded-lg h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Folded (60°)</span>
                <span>Open Hip (140°)</span>
              </div>
            </div>

            {/* Spine Angle Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>Spine Extension Angle</span>
                <span className="text-sage-700">{spineAngle}°</span>
              </div>
              <input
                type="range"
                min="120"
                max="180"
                value={spineAngle}
                onChange={(e) => setSpineAngle(Number(e.target.value))}
                className="w-full accent-sage-600 bg-sand-200 rounded-lg h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Curved (120°)</span>
                <span>Neutral Straight (180°)</span>
              </div>
            </div>

          </div>

          {/* Asana Guide & Cues Card */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
              <Info className="w-4 h-4 text-sage-600" />
              <span>Anatomical Guidance</span>
            </h3>

            <div className="text-xs space-y-3">
              <div>
                <span className="font-bold text-slate-700 block">Sanskrit Name:</span>
                <span className="text-slate-600 italic">{currentAsanaObj.sanskritName}</span>
              </div>
              <div>
                <span className="font-bold text-slate-700 block">Master Alignment Rule:</span>
                <p className="text-slate-600 mt-0.5 leading-relaxed">{currentAsanaObj.alignmentCues}</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
