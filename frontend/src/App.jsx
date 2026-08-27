import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import AiPoseCoachView from './components/AiPoseCoachView';
import AiRoutineBuilderView from './components/AiRoutineBuilderView';
import PranayamaStudioView from './components/PranayamaStudioView';
import AsanaLibraryView from './components/AsanaLibraryView';
import YouTubeDiscoveryView from './components/YouTubeDiscoveryView';
import MoodYogaView from './components/MoodYogaView';
import NutritionView from './components/NutritionView';
import CalendarView from './components/CalendarView';
import ChallengesView from './components/ChallengesView';
import TrainerPortalView from './components/TrainerPortalView';
import AdminDashboardView from './components/AdminDashboardView';
import YogaSageChatView from './components/YogaSageChatView';
import ClassMarketplaceView from './components/ClassMarketplaceView';
import AnalyticsView from './components/AnalyticsView';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentStreak, setCurrentStreak] = useState(7);
  const [userLevel, setUserLevel] = useState('Intermediate');
  const [darkMode, setDarkMode] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'pose-coach':
        return <AiPoseCoachView />;
      case 'routine-builder':
        return <AiRoutineBuilderView />;
      case 'pranayama':
        return <PranayamaStudioView />;
      case 'asana-library':
        return <AsanaLibraryView />;
      case 'youtube':
        return <YouTubeDiscoveryView />;
      case 'mood-yoga':
        return <MoodYogaView />;
      case 'nutrition':
        return <NutritionView />;
      case 'calendar':
        return <CalendarView />;
      case 'challenges':
        return <ChallengesView />;
      case 'trainer-portal':
        return <TrainerPortalView />;
      case 'admin-panel':
        return <AdminDashboardView />;
      case 'yoga-sage':
        return <YogaSageChatView />;
      case 'marketplace':
        return <ClassMarketplaceView />;
      case 'analytics':
        return <AnalyticsView />;
      default:
        return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <ToastProvider>
      <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
        darkMode 
          ? 'bg-slate-950 text-slate-100 selection:bg-purple-600 selection:text-white' 
          : 'bg-sand-50 text-slate-800 selection:bg-emerald-600 selection:text-white'
      }`}>
        
        {/* Top Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          currentStreak={currentStreak}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Main View Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </main>

        {/* Modern Calm Footer */}
        <footer className={`border-t py-8 mt-12 transition-colors ${
          darkMode ? 'border-slate-800 bg-slate-900/60 backdrop-blur-md' : 'border-sand-200 bg-white/60 backdrop-blur-md'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🧘‍♀️</span>
              <span className={`font-serif font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>YogaLife AI</span>
              <span className="text-xs text-slate-400">— Production Java Full Stack Platform</span>
            </div>

            <div className="flex items-center gap-6 text-xs text-slate-400">
              <span>Spring Boot 3 REST API</span>
              <span>•</span>
              <span>YouTube Data API</span>
              <span>•</span>
              <span>Stripe Payments</span>
              <span>•</span>
              <span>Email / SMS Alerts</span>
            </div>
          </div>
        </footer>

      </div>
    </ToastProvider>
  );
}
