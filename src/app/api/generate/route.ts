import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateBoundaryResponses } from '@/lib/ai/anthropic'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { scenario } = await request.json()

    if (!scenario || typeof scenario !== 'string' || scenario.trim().length === 0) {
      return NextResponse.json({ error: 'Scenario is required' }, { status: 400 })
    }

    if (scenario.length > 1000) {
      return NextResponse.json({ error: 'Scenario too long' }, { status: 400 })
    }

    const result = await generateBoundaryResponses(scenario.trim())

    return NextResponse.json(result)
  } catch (error: unknown) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate responses' },
      { status: 500 }
    )
  }
}