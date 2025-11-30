import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { apiKey, currentModes, usage } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ error: 'API key required' }, { status: 400 })
    }

    // Call Gemini API to generate new mode based on usage patterns
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are an AI system designer. Based on the following existing modes and usage patterns, design a new innovative mode that would be useful.

Existing modes: ${JSON.stringify(currentModes, null, 2)}

Create a JSON response with the following structure:
{
  "name": "mode name",
  "description": "brief description",
  "systemPrompt": "detailed system prompt for this mode",
  "icon": "single emoji",
  "color": "hex color code",
  "capabilities": ["capability1", "capability2"]
}

Make it creative and useful!`
          }]
        }],
        generationConfig: {
          temperature: 0.9,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        }
      })
    })

    const data = await response.json()

    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      const responseText = data.candidates[0].content.parts[0].text

      // Extract JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const newMode = JSON.parse(jsonMatch[0])
        return NextResponse.json({ mode: newMode })
      }
    }

    return NextResponse.json({ error: 'Failed to generate mode' }, { status: 500 })
  } catch (error) {
    console.error('Improve API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
