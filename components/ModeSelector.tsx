'use client'

import { useAgentStore } from '@/store/agentStore'
import { motion } from 'framer-motion'

export default function ModeSelector() {
  const { modes, currentMode, setCurrentMode } = useAgentStore()

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex gap-3 pb-2 px-1 min-w-max">
        {modes.map((mode, index) => (
          <motion.button
            key={mode.id}
            onClick={() => setCurrentMode(mode)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex-shrink-0 flex flex-col items-center gap-2 p-4 rounded-2xl transition-all active:scale-95 min-w-[90px] ${
              currentMode.id === mode.id
                ? 'glass-effect glow-effect'
                : 'glass-effect hover:bg-agent-card/80'
            }`}
            style={{
              borderColor: currentMode.id === mode.id ? mode.color + '40' : 'transparent',
              borderWidth: 2
            }}
          >
            <div
              className="text-3xl w-12 h-12 flex items-center justify-center rounded-full"
              style={{
                backgroundColor: mode.color + '20',
                boxShadow: currentMode.id === mode.id ? `0 0 20px ${mode.color}40` : 'none'
              }}
            >
              {mode.icon}
            </div>
            <span className="text-xs font-medium text-center">{mode.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
