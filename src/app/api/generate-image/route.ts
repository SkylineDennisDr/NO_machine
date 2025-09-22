import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateImage, saveImageToDisk } from '@/lib/ai/google-ai'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { prompt } = await request.json()

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const imageUrl = await generateImage(prompt.trim())
    const filePath = await saveImageToDisk(imageUrl, prompt.trim())

    return NextResponse.json({
      imageUrl,
      filePath,
      message: `Image saved to: ${filePath}`
    })
  } catch (error: unknown) {
    console.error('Image generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    )
  }
}