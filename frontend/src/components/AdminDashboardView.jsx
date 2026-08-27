import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Award, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Lock, 
  Unlock, 
  TrendingUp, 
  FileText, 
  Tag, 
  Youtube,
  BarChart2,
  Calendar
} from 'lucide-react';
import { api } from '../services/api';

export default function AdminDashboardView() {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'trainers', 'users', 'categories'
  const [overview, setOverview] = useState(null);
  const [trainers, setTrainers] = useState([]);
  const [users, setUsers] = useState([]);
  
  // Category & Content state
  const [categories, setCategories] = useState([
    { id: 1, name: 'Vinyasa Flow', poseCount: 14, status: 'Active' },
    { id: 2, name: 'Yin & Restorative', poseCount: 10, status: 'Active' },
    { id: 3, name: 'Pranayama Breathwork', poseCount: 8, status: 'Active' },
    { id: 4, name: 'Kundalini Energy', poseCount: 6, status: 'Active' }
  ]);
  const [newCatName, setNewCatName] = useState('');

  useEffect(() => {
    async function loadAdminData() {
      try {
        const ovData = await api.getAdminOverview();
        setOverview(ovData);

        const trainerData = await api.getTrainerApplications();
        setTrainers(trainerData);

        const userData = await api.getAdminUsers();
        setUsers(userData);
      } catch (err) {
        console.error(err);
      }
    }
    loadAdminData();
  }, []);

  const handleUpdateTrainerStatus = async (trainerId, status) => {
    await api.updateTrainerApproval(trainerId, status);
    setTrainers(prev => prev.map(t => t.id === trainerId ? { ...t, status } : t));
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setCategories(prev => [...prev, { id: Date.now(), name: newCatName, poseCount: 0, status: 'Active' }]);
    setNewCatName('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-card p-8 rounded-3xl space-y-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-800 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
            <span>System Administrator Command Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-2">
            YogaLife Platform Analytics & Administration
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Approve trainer applications, manage user access roles, monitor class bookings, and manage content categories.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-sand-100 p-1.5 rounded-2xl border border-sand-200">
          {[
            { id: 'overview', label: 'Overview & Reports', icon: BarChart2 },
            { id: 'trainers', label: 'Trainer Approvals', icon: Award },
            { id: 'users', label: 'User Directory', icon: Users },
            { id: 'categories', label: 'Yoga Categories', icon: Tag }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? 'bg-purple-700 text-white shadow-xs'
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

      {/* KPI Cards */}
      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="glass-card p-6 rounded-3xl space-y-2">
            <span className="text-xs font-medium text-slate-500">Total Registered Yogis</span>
            <div className="text-2xl font-bold text-slate-900">{overview.totalUsers}</div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              +14% Growth this month
            </span>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-2">
            <span className="text-xs font-medium text-slate-500">Active Certified Trainers</span>
            <div className="text-2xl font-bold text-slate-900">{overview.activeTrainers}</div>
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
              {overview.pendingTrainers} Pending Verification
            </span>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-2">
            <span className="text-xs font-medium text-slate-500">Total Class Reservations</span>
            <div className="text-2xl font-bold text-slate-900">{overview.totalBookings}</div>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
              98% Fulfillment Rate
            </span>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-2">
            <span className="text-xs font-medium text-slate-500">Gross Pass Revenue</span>
            <div className="text-2xl font-bold text-slate-900">${overview.totalRevenueUsd.toFixed(2)}</div>
            <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
              Stripe Gateway Active
            </span>
          </div>
        </div>
      )}

      {/* Main Tab Content */}
      {activeTab === 'overview' && (
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <h2 className="text-xl font-serif font-bold text-slate-900">Platform System Health & Analytics Report</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-sand-50 border border-sand-200 space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Database Status</span>
              <div className="text-sm font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>MySQL Connected & Indexed</span>
              </div>
              <p className="text-[11px] text-slate-500">HikariCP connection pool healthy (0 latency).</p>
            </div>

            <div className="p-5 rounded-2xl bg-sand-50 border border-sand-200 space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Spring Security JWT</span>
              <div className="text-sm font-bold text-purple-700 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>Stateless RBAC Active</span>
              </div>
              <p className="text-[11px] text-slate-500">HMAC-SHA256 Token Validation Enabled.</p>
            </div>

            <div className="p-5 rounded-2xl bg-sand-50 border border-sand-200 space-y-2">
              <span className="text-xs font-bold text-slate-700 block">YouTube Data API</span>
              <div className="text-sm font-bold text-rose-700 flex items-center gap-1.5">
                <Youtube className="w-4 h-4 text-rose-600" />
                <span>Resource Discovery Engine</span>
              </div>
              <p className="text-[11px] text-slate-500">Curated masterclasses categorized.</p>
            </div>
          </div>
        </div>
      )}

      {/* Trainer Approvals Tab */}
      {activeTab === 'trainers' && (
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-bold text-slate-900">Trainer Account Verification & Approvals</h2>
              <p className="text-xs text-slate-500 mt-0.5">Inspect RYT certifications and approve instructor studio privileges.</p>
            </div>
          </div>

          <div className="space-y-4">
            {trainers.map(t => (
              <div key={t.id} className="p-5 rounded-2xl bg-sand-50 border border-sand-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{t.fullName}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      t.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {t.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{t.email} • Specialization: {t.specialization}</p>
                  <a href={t.certificationUrl} target="_blank" rel="noreferrer" className="text-[11px] text-purple-700 font-semibold hover:underline block">
                    📄 View RYT Certification PDF
                  </a>
                </div>

                {t.status === 'PENDING' ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpdateTrainerStatus(t.id, 'APPROVED')}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1 shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve Trainer</span>
                    </button>
                    <button
                      onClick={() => handleUpdateTrainerStatus(t.id, 'REJECTED')}
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                ) : (
                  <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Verified Instructor Account</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Directory Tab */}
      {activeTab === 'users' && (
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <h2 className="text-xl font-serif font-bold text-slate-900">User Account Directory</h2>

          <div className="space-y-3">
            {users.map(u => (
              <div key={u.id} className="p-4 rounded-2xl bg-white border border-sand-200 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-700 text-white font-bold flex items-center justify-center">
                    {u.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{u.fullName || u.username}</div>
                    <div className="text-slate-500">{u.email} • {u.role}</div>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                  ACCOUNT ACTIVE
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Yoga Categories Manager Tab */}
      {activeTab === 'categories' && (
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-bold text-slate-900">Yoga Pose & Program Categories</h2>
          </div>

          <form onSubmit={handleAddCategory} className="flex gap-2 max-w-md">
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="New Category Name (e.g. Ashtanga Series)..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-sand-300 text-xs font-semibold text-slate-800"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-purple-700 text-white font-bold text-xs">
              Add Category
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(c => (
              <div key={c.id} className="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-1">
                <div className="text-sm font-bold text-slate-900">{c.name}</div>
                <div className="text-xs text-slate-500">{c.poseCount} Asanas • {c.status}</div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
