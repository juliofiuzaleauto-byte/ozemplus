'use client'

import { useState, useEffect } from 'react'
import { Camera, Droplet, Activity, TrendingUp, Calendar, Plus, X } from 'lucide-react'
import { InjectionLog } from './components/InjectionLog'
import { NutritionTracker } from './components/NutritionTracker'
import { ProgressCharts } from './components/ProgressCharts'
import { Notifications } from './components/Notifications'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'injections' | 'progress'>('dashboard')
  const [showNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    // Request notification permission on mount
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-2 rounded-xl">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800">OzemPlus</h1>
                <p className="text-xs sm:text-sm text-gray-600">Acompanhamento Ozempic</p>
              </div>
            </div>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-emerald-50 rounded-lg transition-colors"
            >
              <Calendar className="w-6 h-6 text-emerald-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Notifications Panel */}
      {showNotifications && (
        <Notifications onClose={() => setShowNotifications(false)} />
      )}

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-white rounded-2xl shadow-sm p-2 flex gap-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'dashboard'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab('injections')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'injections'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">Injeções</span>
            </span>
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'progress'
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Progresso</span>
            </span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20">
        {activeTab === 'dashboard' && <NutritionTracker />}
        {activeTab === 'injections' && <InjectionLog />}
        {activeTab === 'progress' && <ProgressCharts />}
      </main>
    </div>
  )
}
