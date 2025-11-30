import { useEffect, useRef, useState, useCallback } from 'react'
import { useAgentStore } from '@/store/agentStore'

export function useGeminiVoice() {
  const {
    setIsListening,
    setIsProcessing,
    setTranscript,
    setResponse,
    currentMode,
    geminiApiKey
  } = useAgentStore()

  const [isConnected, setIsConnected] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const recognitionRef = useRef<any>(null)
  const wsRef = useRef<WebSocket | null>(null)

  // Initialize Web Speech API for voice recognition
  useEffect(() => {
    if (typeof window === 'undefined') return

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result: any) => result.transcript)
        .join('')

      setTranscript(transcript)

      // If final result, process with Gemini
      if (event.results[event.results.length - 1].isFinal) {
        processWithGemini(transcript)
      }
    }

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error)
      setIsListening(false)
    }

    recognitionRef.current = recognition
    setIsConnected(true)
  }, [])

  const processWithGemini = async (text: string) => {
    if (!geminiApiKey) {
      setResponse('Please configure your Gemini API key in settings')
      speak('Please configure your Gemini API key in settings')
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiApiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${currentMode.systemPrompt}\n\nUser: ${text}`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        })
      })

      const data = await response.json()

      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        const responseText = data.candidates[0].content.parts[0].text
        setResponse(responseText)
        speak(responseText)
      } else {
        setResponse('Sorry, I could not process that request.')
        speak('Sorry, I could not process that request.')
      }
    } catch (error) {
      console.error('Gemini API error:', error)
      setResponse('Error connecting to Gemini API')
      speak('Error connecting to Gemini API')
    } finally {
      setIsProcessing(false)
    }
  }

  const speak = (text: string) => {
    if (typeof window === 'undefined') return

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1.0
    utterance.pitch = 1.0
    utterance.volume = 1.0

    window.speechSynthesis.cancel() // Cancel any ongoing speech
    window.speechSynthesis.speak(utterance)
  }

  const startListening = useCallback(async () => {
    if (!recognitionRef.current) {
      console.error('Speech recognition not initialized')
      return
    }

    try {
      // Request microphone permission
      await navigator.mediaDevices.getUserMedia({ audio: true })

      recognitionRef.current.start()
      setIsListening(true)
      setTranscript('')
      setResponse('')
    } catch (error) {
      console.error('Error starting recognition:', error)
      setIsConnected(false)
    }
  }, [])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }, [])

  return {
    startListening,
    stopListening,
    isConnected
  }
}
