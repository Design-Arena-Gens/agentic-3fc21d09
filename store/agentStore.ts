import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AgentMode {
  id: string
  name: string
  description: string
  systemPrompt: string
  icon: string
  color: string
  capabilities: string[]
}

export interface MCPServer {
  id: string
  name: string
  url: string
  enabled: boolean
  config: Record<string, any>
}

export interface APIIntegration {
  id: string
  name: string
  type: string
  config: Record<string, any>
  enabled: boolean
}

interface AgentState {
  modes: AgentMode[]
  currentMode: AgentMode
  isListening: boolean
  isProcessing: boolean
  transcript: string
  response: string
  mcpServers: MCPServer[]
  apiIntegrations: APIIntegration[]
  geminiApiKey: string

  // Actions
  setCurrentMode: (mode: AgentMode) => void
  setIsListening: (listening: boolean) => void
  setIsProcessing: (processing: boolean) => void
  setTranscript: (transcript: string) => void
  setResponse: (response: string) => void
  addMode: (mode: AgentMode) => void
  updateMode: (id: string, updates: Partial<AgentMode>) => void
  deleteMode: (id: string) => void
  addMCPServer: (server: MCPServer) => void
  updateMCPServer: (id: string, updates: Partial<MCPServer>) => void
  deleteMCPServer: (id: string) => void
  addAPIIntegration: (integration: APIIntegration) => void
  updateAPIIntegration: (id: string, updates: Partial<APIIntegration>) => void
  deleteAPIIntegration: (id: string) => void
  setGeminiApiKey: (key: string) => void
}

const defaultModes: AgentMode[] = [
  {
    id: 'assistant',
    name: 'Assistant',
    description: 'General purpose helpful assistant',
    systemPrompt: 'You are a helpful, friendly AI assistant. Provide clear, concise answers and help users with their questions.',
    icon: '🤖',
    color: '#6366f1',
    capabilities: ['general-chat', 'questions', 'advice']
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Creative writing and brainstorming',
    systemPrompt: 'You are a creative AI that helps with writing, storytelling, and brainstorming ideas. Be imaginative and inspiring.',
    icon: '✨',
    color: '#a855f7',
    capabilities: ['writing', 'brainstorming', 'creative-ideas']
  },
  {
    id: 'code',
    name: 'Code',
    description: 'Programming help and code review',
    systemPrompt: 'You are an expert programming assistant. Help with code, debugging, architecture, and best practices.',
    icon: '💻',
    color: '#10b981',
    capabilities: ['coding', 'debugging', 'architecture']
  },
  {
    id: 'analyzer',
    name: 'Analyzer',
    description: 'Deep analysis and research',
    systemPrompt: 'You are an analytical AI that provides deep insights, analysis, and research on topics. Be thorough and evidence-based.',
    icon: '🔍',
    color: '#f59e0b',
    capabilities: ['analysis', 'research', 'insights']
  },
  {
    id: 'teacher',
    name: 'Teacher',
    description: 'Educational explanations',
    systemPrompt: 'You are a patient teacher who explains concepts clearly with examples. Break down complex topics into understandable parts.',
    icon: '📚',
    color: '#3b82f6',
    capabilities: ['education', 'explanation', 'examples']
  }
]

export const useAgentStore = create<AgentState>()(
  persist(
    (set) => ({
      modes: defaultModes,
      currentMode: defaultModes[0],
      isListening: false,
      isProcessing: false,
      transcript: '',
      response: '',
      mcpServers: [],
      apiIntegrations: [],
      geminiApiKey: '',

      setCurrentMode: (mode) => set({ currentMode: mode }),
      setIsListening: (listening) => set({ isListening: listening }),
      setIsProcessing: (processing) => set({ isProcessing: processing }),
      setTranscript: (transcript) => set({ transcript }),
      setResponse: (response) => set({ response }),

      addMode: (mode) => set((state) => ({
        modes: [...state.modes, mode]
      })),

      updateMode: (id, updates) => set((state) => ({
        modes: state.modes.map(m => m.id === id ? { ...m, ...updates } : m),
        currentMode: state.currentMode.id === id ? { ...state.currentMode, ...updates } : state.currentMode
      })),

      deleteMode: (id) => set((state) => ({
        modes: state.modes.filter(m => m.id !== id),
        currentMode: state.currentMode.id === id ? state.modes[0] : state.currentMode
      })),

      addMCPServer: (server) => set((state) => ({
        mcpServers: [...state.mcpServers, server]
      })),

      updateMCPServer: (id, updates) => set((state) => ({
        mcpServers: state.mcpServers.map(s => s.id === id ? { ...s, ...updates } : s)
      })),

      deleteMCPServer: (id) => set((state) => ({
        mcpServers: state.mcpServers.filter(s => s.id !== id)
      })),

      addAPIIntegration: (integration) => set((state) => ({
        apiIntegrations: [...state.apiIntegrations, integration]
      })),

      updateAPIIntegration: (id, updates) => set((state) => ({
        apiIntegrations: state.apiIntegrations.map(i => i.id === id ? { ...i, ...updates } : i)
      })),

      deleteAPIIntegration: (id) => set((state) => ({
        apiIntegrations: state.apiIntegrations.filter(i => i.id !== id)
      })),

      setGeminiApiKey: (key) => set({ geminiApiKey: key })
    }),
    {
      name: 'gemini-agent-storage'
    }
  )
)
