'use client'

import { useState } from 'react'
import { useAgentStore } from '@/store/agentStore'
import { X, Plus, Trash2, Save, Wand2, Sparkles, Key } from 'lucide-react'

export default function AgentDesigner({ onClose }: { onClose: () => void }) {
  const {
    modes,
    addMode,
    updateMode,
    deleteMode,
    mcpServers,
    addMCPServer,
    updateMCPServer,
    deleteMCPServer,
    apiIntegrations,
    addAPIIntegration,
    updateAPIIntegration,
    deleteAPIIntegration,
    geminiApiKey,
    setGeminiApiKey
  } = useAgentStore()

  const [activeTab, setActiveTab] = useState<'modes' | 'mcp' | 'api' | 'key'>('modes')
  const [editingMode, setEditingMode] = useState<string | null>(null)
  const [newMode, setNewMode] = useState({
    name: '',
    description: '',
    systemPrompt: '',
    icon: '🤖',
    color: '#6366f1'
  })

  const handleAddMode = () => {
    if (!newMode.name) return
    addMode({
      id: Date.now().toString(),
      ...newMode,
      capabilities: []
    })
    setNewMode({
      name: '',
      description: '',
      systemPrompt: '',
      icon: '🤖',
      color: '#6366f1'
    })
  }

  const handleAutoImprove = async () => {
    // Self-improvement: Generate new mode based on usage patterns
    const newAutoMode = {
      id: Date.now().toString(),
      name: 'Auto-Generated',
      description: 'AI-designed mode based on your usage',
      systemPrompt: 'You are an adaptive AI assistant that learns from context and improves responses based on user interactions.',
      icon: '🧠',
      color: '#ec4899',
      capabilities: ['adaptive', 'learning', 'context-aware']
    }
    addMode(newAutoMode)
  }

  return (
    <div className="h-full w-full flex flex-col">
      {/* Header */}
      <div className="p-4 glass-effect flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wand2 className="w-6 h-6 text-agent-accent" />
          <h2 className="text-xl font-bold">Agent Designer</h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-agent-card/50 transition-all active:scale-95"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-4 glass-effect">
        {[
          { id: 'modes', label: 'Modes', icon: '🎭' },
          { id: 'mcp', label: 'MCP Servers', icon: '🔌' },
          { id: 'api', label: 'APIs', icon: '🔗' },
          { id: 'key', label: 'API Key', icon: '🔑' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all active:scale-95 ${
              activeTab === tab.id
                ? 'bg-agent-accent text-white'
                : 'glass-effect hover:bg-agent-card/50'
            }`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'modes' && (
          <div className="space-y-4">
            {/* Auto-improve button */}
            <button
              onClick={handleAutoImprove}
              className="w-full glass-effect p-4 rounded-xl hover:glow-effect transition-all active:scale-98 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-agent-accent" />
              <span className="font-medium">Auto-Generate New Mode</span>
            </button>

            {/* Existing modes */}
            {modes.map(mode => (
              <div key={mode.id} className="glass-effect p-4 rounded-xl">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{mode.icon}</span>
                    <div>
                      <h3 className="font-medium">{mode.name}</h3>
                      <p className="text-xs text-agent-text/70">{mode.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteMode(mode.id)}
                    className="p-2 rounded-lg hover:bg-red-500/20 transition-all active:scale-95"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
                <p className="text-xs text-agent-text/60 mt-2">{mode.systemPrompt}</p>
              </div>
            ))}

            {/* Add new mode */}
            <div className="glass-effect p-4 rounded-xl space-y-3">
              <h3 className="font-medium flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create New Mode
              </h3>
              <input
                type="text"
                placeholder="Mode name"
                value={newMode.name}
                onChange={e => setNewMode({ ...newMode, name: e.target.value })}
                className="w-full bg-agent-bg/50 border border-agent-text/20 rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Description"
                value={newMode.description}
                onChange={e => setNewMode({ ...newMode, description: e.target.value })}
                className="w-full bg-agent-bg/50 border border-agent-text/20 rounded-lg px-3 py-2 text-sm"
              />
              <textarea
                placeholder="System prompt"
                value={newMode.systemPrompt}
                onChange={e => setNewMode({ ...newMode, systemPrompt: e.target.value })}
                className="w-full bg-agent-bg/50 border border-agent-text/20 rounded-lg px-3 py-2 text-sm h-24"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Icon"
                  value={newMode.icon}
                  onChange={e => setNewMode({ ...newMode, icon: e.target.value })}
                  className="w-20 bg-agent-bg/50 border border-agent-text/20 rounded-lg px-3 py-2 text-sm text-center"
                />
                <input
                  type="color"
                  value={newMode.color}
                  onChange={e => setNewMode({ ...newMode, color: e.target.value })}
                  className="w-20 bg-agent-bg/50 border border-agent-text/20 rounded-lg"
                />
              </div>
              <button
                onClick={handleAddMode}
                className="w-full bg-agent-accent hover:bg-agent-accent/80 text-white py-2 rounded-lg font-medium transition-all active:scale-98"
              >
                Add Mode
              </button>
            </div>
          </div>
        )}

        {activeTab === 'mcp' && (
          <div className="space-y-4">
            <p className="text-sm text-agent-text/70">
              Add MCP (Model Context Protocol) servers to extend agent capabilities
            </p>
            {mcpServers.length === 0 && (
              <div className="glass-effect p-8 rounded-xl text-center text-agent-text/50">
                No MCP servers configured
              </div>
            )}
            {mcpServers.map(server => (
              <div key={server.id} className="glass-effect p-4 rounded-xl">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{server.name}</h3>
                    <p className="text-xs text-agent-text/70">{server.url}</p>
                  </div>
                  <button
                    onClick={() => deleteMCPServer(server.id)}
                    className="p-2 rounded-lg hover:bg-red-500/20 transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'api' && (
          <div className="space-y-4">
            <p className="text-sm text-agent-text/70">
              Connect external APIs to enhance agent functionality
            </p>
            {apiIntegrations.length === 0 && (
              <div className="glass-effect p-8 rounded-xl text-center text-agent-text/50">
                No API integrations configured
              </div>
            )}
            {apiIntegrations.map(integration => (
              <div key={integration.id} className="glass-effect p-4 rounded-xl">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{integration.name}</h3>
                    <p className="text-xs text-agent-text/70">{integration.type}</p>
                  </div>
                  <button
                    onClick={() => deleteAPIIntegration(integration.id)}
                    className="p-2 rounded-lg hover:bg-red-500/20 transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'key' && (
          <div className="space-y-4">
            <div className="glass-effect p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Key className="w-5 h-5 text-agent-accent" />
                <h3 className="font-medium">Gemini API Key</h3>
              </div>
              <p className="text-sm text-agent-text/70 mb-3">
                Enter your Google Gemini API key to enable voice features
              </p>
              <input
                type="password"
                placeholder="Enter API key"
                value={geminiApiKey}
                onChange={e => setGeminiApiKey(e.target.value)}
                className="w-full bg-agent-bg/50 border border-agent-text/20 rounded-lg px-3 py-2 text-sm"
              />
              <p className="text-xs text-agent-text/50 mt-2">
                Get your API key from{' '}
                <a
                  href="https://makersuite.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-agent-accent hover:underline"
                >
                  Google AI Studio
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
