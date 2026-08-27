import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  Youtube,
  Play
} from 'lucide-react';

export default function AsanaLibraryView() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All', 'Hatha Yoga', 'Vinyasa Yoga', 'Ashtanga Yoga', 'Yin Yoga', 
    'Power Yoga', 'Iyengar Yoga', 'Kundalini Yoga', 'Restorative Yoga', 
    'Prenatal Yoga', 'Beginner Yoga', 'Meditation', 'Pranayama'
  ];

  const asanas = [
    {
      code: "adho_mukha_svanasana",
      englishName: "Downward-Facing Dog",
      sanskritName: "Adho Mukha Svanasana",
      category: "Hatha Yoga",
      difficulty: "Beginner",
      description: "An essential inverted posture that calms the brain, elongates hamstrings, and strengthens arms.",
      benefits: "Decompresses spine, improves brain circulation, relieves anxiety.",
      instructions: "Start on all fours. Tuck toes, lift knees, and press hips upward towards ceiling.",
      precautions: "Avoid if experiencing severe carpal tunnel or late-term pregnancy.",
      youtubeUrl: "https://www.youtube.com/watch?v=v7SN-d4qXx0"
    },
    {
      code: "virabhadrasana_ii",
      englishName: "Warrior II",
      sanskritName: "Virabhadrasana II",
      category: "Vinyasa Yoga",
      difficulty: "Beginner",
      description: "A powerful standing pose that builds stamina, opens hips, and strengthens quadriceps.",
      benefits: "Strengthens legs, opens hips, improves concentration and stamina.",
      instructions: "Step feet 4 feet apart. Turn right foot out 90 degrees, bend knee to 90 degrees, extend arms parallel to floor.",
      precautions: "Modify knee depth if experiencing acute knee inflammation.",
      youtubeUrl: "https://www.youtube.com/watch?v=4vTJHUDB5ak"
    },
    {
      code: "nadi_shodhana",
      englishName: "Alternate Nostril Breathing",
      sanskritName: "Nadi Shodhana Pranayama",
      category: "Pranayama",
      difficulty: "Beginner",
      description: "Purification breathing technique that balances left (Ida) and right (Pingala) energy channels.",
      benefits: "Calms nervous system, lowers stress, enhances mental clarity.",
      instructions: "Use right thumb to close right nostril, inhale left. Close left, exhale right. Repeat cycle.",
      precautions: "Do not force breath retention if feeling short of breath.",
      youtubeUrl: "https://www.youtube.com/watch?v=hJbRpHZr_d0"
    }
  ];

  const filteredAsanas = selectedCategory === 'All'
    ? asanas
    : asanas.filter(a => a.category.equalsIgnoreCase(selectedCategory));

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-sage-800 bg-sage-50 px-3 py-1 rounded-full border border-sage-200">
          <BookOpen className="w-3.5 h-3.5 text-sage-600" />
          <span>Comprehensive 12-Category Asana Sanctuary</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Yoga & Pranayama Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Detailed anatomical cues, health benefits, precautions, and video masterclasses across 12 classical yoga categories.
        </p>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-sage-700 text-white border-sage-700 shadow-xs'
                : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asanas Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAsanas.map((a) => (
          <div key={a.code} className="glass-card p-6 rounded-3xl space-y-4 border border-sand-200 shadow-md flex flex-col justify-between">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-sage-100 text-sage-800 text-[10px] font-bold">
                  {a.category}
                </span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                  {a.difficulty}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-slate-900">{a.englishName}</h3>
                <p className="text-xs text-sage-700 font-semibold italic">{a.sanskritName}</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{a.description}</p>

              <div className="space-y-2 pt-2 border-t border-sand-200 text-xs">
                <div>
                  <strong className="text-slate-800 block text-[11px]">Benefits:</strong>
                  <p className="text-slate-600 text-[11px]">{a.benefits}</p>
                </div>
                <div>
                  <strong className="text-slate-800 block text-[11px]">Instructions:</strong>
                  <p className="text-slate-600 text-[11px]">{a.instructions}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[10px] text-amber-950 flex items-start gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Precautions:</strong> {a.precautions}</span>
                </div>
              </div>
            </div>

            <a
              href={a.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full mt-2 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 border border-rose-200"
            >
              <Youtube className="w-4 h-4 text-rose-600" />
              <span>Watch Video Tutorial</span>
            </a>

          </div>
        ))}
      </div>

    </div>
  );
}
