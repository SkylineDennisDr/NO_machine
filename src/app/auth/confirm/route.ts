import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const code = searchParams.get('code')
  const next = '/generate'

  const redirectTo = request.url.includes('localhost')
    ? `http://localhost:3001${next}`
    : `${process.env.NEXT_PUBLIC_APP_URL}${next}`

  const supabase = await createClient()

  // Handle different auth flow types
  if (code) {
    // Handle the code-based auth flow (email confirmations)
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      return NextResponse.redirect(redirectTo)
    }
  } else if (token_hash && type) {
    // Handle the token-based auth flow (OTP)
    const { error } = await supabase.auth.verifyOtp({
      type: type as 'email' | 'signup' | 'invite' | 'recovery' | 'email_change',
      token_hash,
    })

    if (!error) {
      return NextResponse.redirect(redirectTo)
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${redirectTo}?error=Could not authenticate user`)
}