'use client'

import { useState, useEffect, useRef } from 'react'
import { Camera, Upload, X, Calendar, Trash2 } from 'lucide-react'

interface Injection {
  id: string
  date: string
  time: string
  photo?: string
  notes?: string
}

export function InjectionLog() {
  const [injections, setInjections] = useState<Injection[]>([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)
  const [notes, setNotes] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Load injections from localStorage
    const stored = localStorage.getItem('injections')
    if (stored) {
      setInjections(JSON.parse(stored))
    }
  }, [])

  const saveInjections = (newInjections: Injection[]) => {
    setInjections(newInjections)
    localStorage.setItem('injections', JSON.stringify(newInjections))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedPhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddInjection = () => {
    if (!selectedPhoto) {
      alert('Por favor, adicione uma foto da injeção')
      return
    }

    const now = new Date()
    const newInjection: Injection = {
      id: Date.now().toString(),
      date: now.toISOString().split('T')[0],
      time: now.toTimeString().split(' ')[0].substring(0, 5),
      photo: selectedPhoto,
      notes: notes
    }

    const updatedInjections = [newInjection, ...injections]
    saveInjections(updatedInjections)
    
    // Reset form
    setSelectedPhoto(null)
    setNotes('')
    setShowAddModal(false)
    
    // Show notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Injeção Registrada! 💉', {
        body: 'Sua injeção foi registrada com sucesso.',
        icon: '/icon.svg'
      })
    }
  }

  const handleDeleteInjection = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este registro?')) {
      const updatedInjections = injections.filter(inj => inj.id !== id)
      saveInjections(updatedInjections)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00')
    return date.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    })
  }

  return (
    <div className="space-y-6">
      {/* Add Button */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
        >
          <Camera className="w-5 h-5" />
          Registrar Nova Injeção
        </button>
      </div>

      {/* Injections List */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Histórico de Injeções</h2>
        
        {injections.length === 0 ? (
          <div className="text-center py-12">
            <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">Nenhuma injeção registrada ainda</p>
            <p className="text-sm text-gray-400">Clique no botão acima para adicionar sua primeira injeção</p>
          </div>
        ) : (
          <div className="space-y-4">
            {injections.map((injection) => (
              <div
                key={injection.id}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  {/* Photo */}
                  {injection.photo && (
                    <div className="flex-shrink-0">
                      <img
                        src={injection.photo}
                        alt="Injeção"
                        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg border-2 border-white shadow-sm"
                      />
                    </div>
                  )}
                  
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(injection.date)}</span>
                        </div>
                        <p className="text-lg font-semibold text-gray-800">{injection.time}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteInjection(injection.id)}
                        className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {injection.notes && (
                      <p className="text-sm text-gray-600 mt-2 bg-white rounded-lg p-3">
                        {injection.notes}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-800">Registrar Injeção</h3>
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setSelectedPhoto(null)
                  setNotes('')
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Foto da Injeção *
                </label>
                
                {!selectedPhoto ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition-colors"
                  >
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 mb-1">Clique para fazer upload</p>
                    <p className="text-xs text-gray-400">PNG, JPG até 10MB</p>
                  </div>
                ) : (
                  <div className="relative">
                    <img
                      src={selectedPhoto}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-xl"
                    />
                    <button
                      onClick={() => setSelectedPhoto(null)}
                      className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Observações (opcional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: Local da aplicação, reações, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none"
                  rows={3}
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleAddInjection}
                disabled={!selectedPhoto}
                className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Salvar Registro
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
