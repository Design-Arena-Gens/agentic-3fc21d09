'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Radio } from 'lucide-react'
import { useAgentStore } from '@/store/agentStore'
import { useGeminiVoice } from '@/hooks/useGeminiVoice'

export default function VoiceInterface() {
  const { isListening, isProcessing, transcript, response, currentMode } = useAgentStore()
  const { startListening, stopListening, isConnected } = useGeminiVoice()
  const [audioLevel, setAudioLevel] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleToggleListening = async () => {
    if (isListening) {
      stopListening()
    } else {
      await startListening()
    }
  }

  // Visualize audio level
  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const animate = () => {
      const width = canvas.width
      const height = canvas.height

      ctx.clearRect(0, 0, width, height)

      if (isListening || isProcessing) {
        const bars = 40
        const barWidth = width / bars
        const level = isProcessing ? Math.random() * 0.5 + 0.3 : audioLevel

        for (let i = 0; i < bars; i++) {
          const barHeight = Math.sin(Date.now() / 200 + i / 2) * level * height * 0.4 + height * 0.1
          const gradient = ctx.createLinearGradient(0, height / 2 - barHeight, 0, height / 2 + barHeight)
          gradient.addColorStop(0, currentMode.color + '40')
          gradient.addColorStop(0.5, currentMode.color)
          gradient.addColorStop(1, currentMode.color + '40')

          ctx.fillStyle = gradient
          ctx.fillRect(i * barWidth, height / 2 - barHeight / 2, barWidth - 2, barHeight)
        }
      }

      requestAnimationFrame(animate)
    }

    animate()
  }, [isListening, isProcessing, audioLevel, currentMode.color])

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      {/* Main voice button */}
      <div className="relative">
        {/* Pulse rings */}
        {isListening && (
          <>
            <div className="absolute inset-0 rounded-full border-2 border-agent-accent pulse-ring"></div>
            <div className="absolute inset-0 rounded-full border-2 border-agent-accent pulse-ring" style={{ animationDelay: '1s' }}></div>
          </>
        )}

        {/* Main button */}
        <button
          onClick={handleToggleListening}
          disabled={!isConnected}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all active:scale-95 ${
            isListening
              ? 'bg-agent-accent glow-effect'
              : 'glass-effect hover:glow-effect'
          } ${!isConnected ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isListening ? (
            <Mic className="w-10 h-10 text-white" />
          ) : (
            <MicOff className="w-10 h-10 text-agent-text" />
          )}
        </button>

        {/* Connection indicator */}
        {!isConnected && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
            <Radio className="w-4 h-4 text-white animate-pulse" />
          </div>
        )}
      </div>

      {/* Visualizer */}
      <canvas
        ref={canvasRef}
        width={400}
        height={120}
        className="w-full max-w-sm h-30 rounded-lg glass-effect"
      />

      {/* Transcript display */}
      {transcript && (
        <div className="w-full glass-effect rounded-2xl p-4">
          <p className="text-xs text-agent-accent mb-1">You said:</p>
          <p className="text-sm">{transcript}</p>
        </div>
      )}

      {/* Response display */}
      {response && (
        <div className="w-full glass-effect rounded-2xl p-4">
          <p className="text-xs text-agent-accent mb-1">Agent:</p>
          <p className="text-sm">{response}</p>
        </div>
      )}

      {/* Status text */}
      <p className="text-sm text-agent-text/70">
        {!isConnected ? 'Connecting...' :
         isProcessing ? 'Processing...' :
         isListening ? 'Listening...' :
         'Tap to start'}
      </p>
    </div>
  )
}
