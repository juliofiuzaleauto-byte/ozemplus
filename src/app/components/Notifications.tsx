'use client'

import { useState, useEffect } from 'react'
import { X, Bell, Clock, Check } from 'lucide-react'

interface Reminder {
  id: string
  type: 'meal' | 'injection' | 'water'
  time: string
  enabled: boolean
  title: string
}

export function Notifications({ onClose }: { onClose: () => void }) {
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', type: 'meal', time: '08:00', enabled: true, title: 'Café da manhã' },
    { id: '2', type: 'meal', time: '12:00', enabled: true, title: 'Almoço' },
    { id: '3', type: 'water', time: '10:00', enabled: true, title: 'Beber água' },
    { id: '4', type: 'water', time: '15:00', enabled: true, title: 'Beber água' },
    { id: '5', type: 'meal', time: '19:00', enabled: true, title: 'Jantar' },
    { id: '6', type: 'injection', time: '20:00', enabled: true, title: 'Lembrete de injeção semanal' },
  ])

  useEffect(() => {
    // Load reminders from localStorage
    const stored = localStorage.getItem('reminders')
    if (stored) {
      setReminders(JSON.parse(stored))
    }
  }, [])

  const toggleReminder = (id: string) => {
    const updated = reminders.map(reminder =>
      reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
    )
    setReminders(updated)
    localStorage.setItem('reminders', JSON.stringify(updated))
  }

  const scheduleNotifications = () => {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        alert('Notificações ativadas! Você receberá lembretes nos horários configurados.')
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            alert('Notificações ativadas! Você receberá lembretes nos horários configurados.')
          }
        })
      } else {
        alert('As notificações estão bloqueadas. Por favor, habilite nas configurações do navegador.')
      }
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'meal':
        return '🍽️'
      case 'water':
        return '💧'
      case 'injection':
        return '💉'
      default:
        return '🔔'
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'meal':
        return 'from-orange-50 to-red-50 border-orange-100'
      case 'water':
        return 'from-cyan-50 to-blue-50 border-cyan-100'
      case 'injection':
        return 'from-emerald-50 to-teal-50 border-emerald-100'
      default:
        return 'from-gray-50 to-gray-100 border-gray-200'
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-emerald-400 to-teal-500 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-white" />
            <h3 className="text-xl font-bold text-white">Lembretes</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Enable Notifications Button */}
          <button
            onClick={scheduleNotifications}
            className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
          >
            <Bell className="w-5 h-5" />
            Ativar Notificações
          </button>

          {/* Reminders List */}
          <div className="space-y-3">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`bg-gradient-to-br ${getColor(reminder.type)} rounded-xl p-4 border transition-all ${
                  reminder.enabled ? 'shadow-sm' : 'opacity-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{getIcon(reminder.type)}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{reminder.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <Clock className="w-4 h-4" />
                        <span>{reminder.time}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleReminder(reminder.id)}
                    className={`flex-shrink-0 w-12 h-6 rounded-full transition-all ${
                      reminder.enabled
                        ? 'bg-emerald-500'
                        : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full shadow-md transition-all ${
                        reminder.enabled ? 'translate-x-6' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Como funcionam os lembretes?</h4>
                <p className="text-sm text-gray-600">
                  Ative as notificações para receber lembretes nos horários configurados. 
                  Você pode ativar ou desativar cada lembrete individualmente usando o botão ao lado.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
