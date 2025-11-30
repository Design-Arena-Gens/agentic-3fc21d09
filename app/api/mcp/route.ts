import { NextRequest, NextResponse } from 'next/server'

// MCP Server proxy endpoint
export async function POST(request: NextRequest) {
  try {
    const { serverUrl, method, params } = await request.json()

    if (!serverUrl) {
      return NextResponse.json({ error: 'Server URL required' }, { status: 400 })
    }

    const response = await fetch(serverUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method,
        params,
        id: Date.now()
      })
    })

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('MCP proxy error:', error)
    return NextResponse.json({ error: 'MCP server error' }, { status: 500 })
  }
}
