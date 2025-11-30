'use client'

import { useState, useEffect } from 'react'
import VoiceInterface from '@/components/VoiceInterface'
import ModeSelector from '@/components/ModeSelector'
import AgentDesigner from '@/components/AgentDesigner'
import { useAgentStore } from '@/store/agentStore'
import { Sparkles, Settings } from 'lucide-react'

export default function Home() {
  const [showDesigner, setShowDesigner] = useState(false)
  const { currentMode, isListening } = useAgentStore()

  useEffect(() => {
    // Request permissions on mount
    if (typeof window !== 'undefined' && navigator.mediaDevices) {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .catch(err => console.log('Microphone permission:', err))
    }
  }, [])

  return (
    <main className="h-screen w-screen overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-agent-accent/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <header className="p-4 flex items-center justify-between glass-effect">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-agent-accent" />
            <h1 className="text-xl font-bold text-glow">Gemini Agent</h1>
          </div>
          <button
            onClick={() => setShowDesigner(!showDesigner)}
            className="p-2 rounded-full glass-effect hover:glow-effect transition-all active:scale-95"
          >
            <Settings className={`w-6 h-6 ${showDesigner ? 'text-agent-accent rotate-90' : ''} transition-all`} />
          </button>
        </header>

        {/* Mode badge */}
        <div className="px-4 py-2 flex justify-center">
          <div className="glass-effect px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-agent-accent">
              {currentMode.name} Mode
            </span>
          </div>
        </div>

        {/* Voice Interface */}
        <div className="flex-1 flex items-center justify-center p-4">
          <VoiceInterface />
        </div>

        {/* Mode Selector */}
        <div className="p-4">
          <ModeSelector />
        </div>
      </div>

      {/* Agent Designer Overlay */}
      {showDesigner && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm">
          <AgentDesigner onClose={() => setShowDesigner(false)} />
        </div>
      )}
    </main>
  )
}
