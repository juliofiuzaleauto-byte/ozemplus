'use client'

import { useState, useEffect } from 'react'
import { Plus, Minus, Droplet, Beef, Wheat } from 'lucide-react'

interface DailyNutrition {
  date: string
  protein: number
  fiber: number
  water: number
}

export function NutritionTracker() {
  const [dailyData, setDailyData] = useState<DailyNutrition>({
    date: new Date().toISOString().split('T')[0],
    protein: 0,
    fiber: 0,
    water: 0
  })

  // Goals
  const goals = {
    protein: 100, // grams
    fiber: 30, // grams
    water: 2000 // ml
  }

  useEffect(() => {
    // Load today's data from localStorage
    const today = new Date().toISOString().split('T')[0]
    const stored = localStorage.getItem(`nutrition-${today}`)
    if (stored) {
      setDailyData(JSON.parse(stored))
    } else {
      setDailyData({
        date: today,
        protein: 0,
        fiber: 0,
        water: 0
      })
    }
  }, [])

  const updateNutrition = (type: 'protein' | 'fiber' | 'water', amount: number) => {
    const newData = {
      ...dailyData,
      [type]: Math.max(0, dailyData[type] + amount)
    }
    setDailyData(newData)
    localStorage.setItem(`nutrition-${dailyData.date}`, JSON.stringify(newData))
    
    // Save to history
    const history = JSON.parse(localStorage.getItem('nutrition-history') || '[]')
    const existingIndex = history.findIndex((item: DailyNutrition) => item.date === newData.date)
    if (existingIndex >= 0) {
      history[existingIndex] = newData
    } else {
      history.push(newData)
    }
    localStorage.setItem('nutrition-history', JSON.stringify(history))
  }

  const getPercentage = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100)
  }

  return (
    <div className="space-y-6">
      {/* Quick Add Section */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Registro Rápido</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Protein */}
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Beef className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Proteína</h3>
                <p className="text-xs text-gray-600">{dailyData.protein}g / {goals.protein}g</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateNutrition('protein', -10)}
                className="flex-1 bg-white hover:bg-gray-50 text-gray-700 py-2 rounded-lg transition-colors"
              >
                <Minus className="w-4 h-4 mx-auto" />
              </button>
              <button
                onClick={() => updateNutrition('protein', 10)}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition-colors font-medium"
              >
                +10g
              </button>
              <button
                onClick={() => updateNutrition('protein', 25)}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg transition-colors font-medium"
              >
                +25g
              </button>
            </div>
          </div>

          {/* Fiber */}
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-amber-500 p-2 rounded-lg">
                <Wheat className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Fibra</h3>
                <p className="text-xs text-gray-600">{dailyData.fiber}g / {goals.fiber}g</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateNutrition('fiber', -5)}
                className="flex-1 bg-white hover:bg-gray-50 text-gray-700 py-2 rounded-lg transition-colors"
              >
                <Minus className="w-4 h-4 mx-auto" />
              </button>
              <button
                onClick={() => updateNutrition('fiber', 5)}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg transition-colors font-medium"
              >
                +5g
              </button>
              <button
                onClick={() => updateNutrition('fiber', 10)}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg transition-colors font-medium"
              >
                +10g
              </button>
            </div>
          </div>

          {/* Water */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-cyan-500 p-2 rounded-lg">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Água</h3>
                <p className="text-xs text-gray-600">{dailyData.water}ml / {goals.water}ml</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateNutrition('water', -250)}
                className="flex-1 bg-white hover:bg-gray-50 text-gray-700 py-2 rounded-lg transition-colors"
              >
                <Minus className="w-4 h-4 mx-auto" />
              </button>
              <button
                onClick={() => updateNutrition('water', 250)}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition-colors font-medium"
              >
                +250ml
              </button>
              <button
                onClick={() => updateNutrition('water', 500)}
                className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg transition-colors font-medium"
              >
                +500ml
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Progresso de Hoje</h2>
        <div className="space-y-6">
          {/* Protein Progress */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Proteína</span>
              <span className="text-sm font-bold text-orange-600">
                {dailyData.protein}g / {goals.protein}g
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-400 to-red-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${getPercentage(dailyData.protein, goals.protein)}%` }}
              />
            </div>
          </div>

          {/* Fiber Progress */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Fibra</span>
              <span className="text-sm font-bold text-amber-600">
                {dailyData.fiber}g / {goals.fiber}g
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 to-yellow-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${getPercentage(dailyData.fiber, goals.fiber)}%` }}
              />
            </div>
          </div>

          {/* Water Progress */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Água</span>
              <span className="text-sm font-bold text-cyan-600">
                {dailyData.water}ml / {goals.water}ml
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${getPercentage(dailyData.water, goals.water)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl shadow-sm p-6 border border-emerald-100">
        <h3 className="text-lg font-bold text-gray-800 mb-3">💡 Dicas para Usuários de Ozempic</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 font-bold">•</span>
            <span>Priorize proteínas magras em cada refeição para manter a massa muscular</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 font-bold">•</span>
            <span>Aumente a ingestão de fibras gradualmente para melhorar a digestão</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 font-bold">•</span>
            <span>Mantenha-se hidratado bebendo água ao longo do dia</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-500 font-bold">•</span>
            <span>Faça refeições menores e mais frequentes para evitar desconforto</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
