import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Search, 
  Filter, 
  Sparkles, 
  Youtube, 
  Clock, 
  ExternalLink,
  X
} from 'lucide-react';
import { api } from '../services/api';

export default function YouTubeDiscoveryView() {
  const [videos, setVideos] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = ['All', 'Morning Flow', 'Flexibility', 'Sleep & Relaxation', 'Pranayama', 'Power Vinyasa'];

  useEffect(() => {
    async function loadVideos() {
      setLoading(true);
      try {
        const data = await api.searchYouTubeVideos(searchQuery, selectedCategory);
        setVideos(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadVideos();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
          <Youtube className="w-3.5 h-3.5 text-rose-600" />
          <span>YouTube API Video Discovery & Categorization</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Curated Yogic Video Sanctuary
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Discover, filter, and stream top-rated yoga practice tutorials directly from certified YouTube masters.
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="glass-card p-6 rounded-3xl space-y-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : 'bg-white text-slate-700 border-sand-300 hover:bg-sand-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search YouTube yoga..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-sand-300 text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-rose-500 focus:outline-none"
          />
        </div>

      </div>

      {/* Video Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((vid) => (
          <div key={vid.videoId} className="glass-card rounded-3xl overflow-hidden border border-sand-200 shadow-lg flex flex-col justify-between hover:translate-y-[-2px] transition-transform">
            
            <div>
              <div className="relative h-44 overflow-hidden bg-slate-900 cursor-pointer group" onClick={() => setActiveVideo(vid)}>
                <img
                  src={vid.thumbnailUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center group-hover:bg-slate-950/10 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-white text-[10px] font-bold font-mono">
                  {vid.duration}
                </div>
                <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-md bg-white/90 text-rose-900 text-[10px] font-bold">
                  {vid.category}
                </div>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">{vid.title}</h3>
                <p className="text-[11px] text-slate-500 font-semibold">{vid.channelTitle}</p>
                <p className="text-xs text-slate-600 line-clamp-2 pt-1">{vid.description}</p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setActiveVideo(vid)}
                className="w-full py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-2 border border-rose-200 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-rose-700" />
                <span>Stream Inline Video</span>
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Inline Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card p-6 rounded-3xl max-w-3xl w-full space-y-4 bg-slate-900 text-white border border-slate-800 shadow-2xl relative animate-fade-in">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">{activeVideo.category}</span>
                <h3 className="text-lg font-bold text-white line-clamp-1">{activeVideo.title}</h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-inner">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <span>Channel: <strong className="text-white">{activeVideo.channelTitle}</strong></span>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="text-rose-400 hover:underline flex items-center gap-1"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
