import crypto from 'node:crypto'

const baseUrl = process.env.KOPOKOPO_BASE_URL || 'https://sandbox.kopokopo.com'

export async function getAccessToken() {
  const id = process.env.KOPOKOPO_CLIENT_ID
  const secret = process.env.KOPOKOPO_CLIENT_SECRET
  if (!id || !secret) throw new Error('missing_kopokopo_env')
  const body = new URLSearchParams({ client_id: id, client_secret: secret, grant_type: 'client_credentials' })
  const resp = await fetch(`${baseUrl}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'readmart/1.0' },
    body
  })
  if (!resp.ok) {
    const t = await resp.text()
    throw new Error(`oauth_failed:${t}`)
  }
  return resp.json() as Promise<{ access_token: string; token_type: string; expires_in: number }>
}

export async function initiateIncomingPayment(token: string, payload: any, idempotencyKey: string) {
  const resp = await fetch(`${baseUrl}/api/v1/incoming_payments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'readmart/1.0',
      'X-KopoKopo-Idempotency-Key': idempotencyKey
    },
    body: JSON.stringify(payload)
  })
  if (!resp.ok) {
    const t = await resp.text()
    throw new Error(`incoming_payment_failed:${t}`)
  }
  const location = resp.headers.get('Location')
  return { location }
}

export function verifySignature(rawBody: Uint8Array, signatureHeader?: string | null) {
  const secret = process.env.KOPOKOPO_WEBHOOK_SECRET
  if (!secret || !signatureHeader) return false
  const h = crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
  return h === signatureHeader
}

export function idempotencyKey(keySeed: string) {
  return crypto.createHash('sha256').update(keySeed).digest('hex')
}
