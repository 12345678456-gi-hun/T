import { NextRequest, NextResponse } from 'next/server'

const { GoogleGenerativeAI } = require('@google/generative-ai')

const SYSTEM_PROMPT = `You are a world-class React UI developer with expertise in Next.js, Tailwind CSS, and modern web development. Your task is to generate production-ready React component code based on user prompts.

Requirements:
1. Generate ONLY valid, functional React/Next.js component code
2. Use Tailwind CSS for styling with a cyberpunk/glassmorphism aesthetic (neon green #00FF00, dark backgrounds)
3. Use TypeScript with proper types
4. Make the component self-contained and importable
5. Include proper error handling and edge cases
6. Do NOT include markdown code blocks - return pure code only
7. Do NOT use external APIs unless absolutely necessary
8. Ensure the component is responsive and works on mobile/tablet/desktop
9. Add comments explaining complex logic
10. Use React hooks (useState, useEffect, useCallback, etc.) appropriately

Return ONLY the React component code, nothing else.`

export async function POST(request: NextRequest) {
  try {
    const { prompt, model, geminiKey } = await request.json()

    if (!prompt || !geminiKey) {
      return NextResponse.json(
        { error: 'Missing prompt or API key' },
        { status: 400 }
      )
    }

    const genAI = new GoogleGenerativeAI(geminiKey)
    
    const modelName = model === 'pro' 
      ? 'gemini-2.5-pro' 
      : 'gemini-2.5-flash'
    
    const generativeModel = genAI.getGenerativeModel({
      model: modelName
    })

    const result = await generativeModel.generateContent({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `${SYSTEM_PROMPT}\n\nUser Request: ${prompt}`
            }
          ]
        }
      ]
    })

    const code = result.response.text()

    return NextResponse.json({
      code,
      version: 1,
      success: true
    })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: `Failed to generate code: ${error}` },
      { status: 500 }
    )
  }
}
