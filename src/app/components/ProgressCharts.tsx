'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Calendar } from 'lucide-react'

interface DailyNutrition {
  date: string
  protein: number
  fiber: number
  water: number
}

export function ProgressCharts() {
  const [history, setHistory] = useState<DailyNutrition[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<'7' | '14' | '30'>('7')

  useEffect(() => {
    // Load history from localStorage
    const stored = localStorage.getItem('nutrition-history')
    if (stored) {
      const data = JSON.parse(stored)
      // Sort by date descending
      data.sort((a: DailyNutrition, b: DailyNutrition) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      )
      setHistory(data)
    }
  }, [])

  const getFilteredData = () => {
    const days = parseInt(selectedPeriod)
    return history.slice(0, days).reverse()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00')
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  }

  const getAverage = (type: 'protein' | 'fiber' | 'water') => {
    const data = getFilteredData()
    if (data.length === 0) return 0
    const sum = data.reduce((acc, item) => acc + item[type], 0)
    return Math.round(sum / data.length)
  }

  const goals = {
    protein: 100,
    fiber: 30,
    water: 2000
  }

  const filteredData = getFilteredData()

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Período</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedPeriod('7')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedPeriod === '7'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              7 dias
            </button>
            <button
              onClick={() => setSelectedPeriod('14')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedPeriod === '14'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              14 dias
            </button>
            <button
              onClick={() => setSelectedPeriod('30')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedPeriod === '30'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              30 dias
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Protein Average */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl shadow-sm p-6 border border-orange-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-700">Média de Proteína</h3>
            <TrendingUp className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-orange-600 mb-1">{getAverage('protein')}g</p>
          <p className="text-xs text-gray-600">Meta: {goals.protein}g/dia</p>
        </div>

        {/* Fiber Average */}
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl shadow-sm p-6 border border-amber-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-700">Média de Fibra</h3>
            <TrendingUp className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-bold text-amber-600 mb-1">{getAverage('fiber')}g</p>
          <p className="text-xs text-gray-600">Meta: {goals.fiber}g/dia</p>
        </div>

        {/* Water Average */}
        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl shadow-sm p-6 border border-cyan-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-700">Média de Água</h3>
            <TrendingUp className="w-5 h-5 text-cyan-500" />
          </div>
          <p className="text-3xl font-bold text-cyan-600 mb-1">{getAverage('water')}ml</p>
          <p className="text-xs text-gray-600">Meta: {goals.water}ml/dia</p>
        </div>
      </div>

      {/* Charts */}
      {filteredData.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">Nenhum dado registrado ainda</p>
          <p className="text-sm text-gray-400">Comece a registrar sua nutrição para ver o progresso aqui</p>
        </div>
      ) : (
        <>
          {/* Protein Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Proteína (g)</h3>
            <div className="space-y-3">
              {filteredData.map((day, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">{formatDate(day.date)}</span>
                    <span className="font-semibold text-orange-600">{day.protein}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-orange-400 to-red-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((day.protein / goals.protein) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fiber Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Fibra (g)</h3>
            <div className="space-y-3">
              {filteredData.map((day, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">{formatDate(day.date)}</span>
                    <span className="font-semibold text-amber-600">{day.fiber}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-400 to-yellow-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((day.fiber / goals.fiber) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Water Chart */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Água (ml)</h3>
            <div className="space-y-3">
              {filteredData.map((day, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">{formatDate(day.date)}</span>
                    <span className="font-semibold text-cyan-600">{day.water}ml</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((day.water / goals.water) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
