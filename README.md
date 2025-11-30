# Gemini Voice Agent

A mobile-first progressive web app featuring an agentic voice assistant powered by Google Gemini API with self-improvement capabilities.

## Features

- 🎤 **Voice Interface**: Real-time speech recognition and text-to-speech
- 🎭 **Multiple Modes**: Switch between Assistant, Creative, Code, Analyzer, and Teacher modes
- 🧠 **Agentic Design**: Self-improving AI that can generate new modes
- 🔌 **MCP Server Support**: Integrate Model Context Protocol servers
- 🔗 **API Integrations**: Connect external APIs for enhanced functionality
- 📱 **Mobile-First**: Optimized for mobile devices with PWA support
- ✨ **Beautiful UI**: Glassmorphic design with smooth animations

## Setup

1. Install dependencies:
```bash
npm install
```

2. Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

5. Click the settings icon and add your Gemini API key

## Usage

1. **Select a Mode**: Tap a mode at the bottom to switch assistant personalities
2. **Start Speaking**: Tap the microphone button and speak
3. **Design Modes**: Use the settings to create custom modes
4. **Auto-Generate**: Let the AI design new modes based on your usage

## Deployment

Deploy to Vercel:
```bash
vercel deploy --prod
```

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Google Gemini API
- Web Speech API
