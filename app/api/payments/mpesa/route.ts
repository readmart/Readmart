import { NextResponse } from 'next/server'

export async function POST() {
  const key = process.env.MPESA_CONSUMER_KEY
  const secret = process.env.MPESA_CONSUMER_SECRET
  const shortcode = process.env.MPESA_SHORTCODE
  const passkey = process.env.MPESA_PASSKEY
  const env = process.env.MPESA_ENV

  if (!key || !secret || !shortcode || !passkey || !env) {
    return NextResponse.json({ error: 'missing_env' }, { status: 500 })
  }

  return NextResponse.json({ status: 'not_implemented' }, { status: 501 })
}
