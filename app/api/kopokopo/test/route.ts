import { NextResponse } from 'next/server'
import { getAccessToken } from '@/lib/kopokopo'

export async function GET() {
  try {
    const { access_token, expires_in } = await getAccessToken()
    return NextResponse.json({ ok: true, expires_in, token_length: access_token.length })
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: String(e?.message || e) }, { status: 500 })
  }
}
