import { NextResponse } from 'next/server'
import { getAccessToken, initiateIncomingPayment, idempotencyKey } from '@/lib/kopokopo'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const { orderId, phone, amount, first_name, last_name, email } = await req.json()
  const till = process.env.KOPOKOPO_TILL_NUMBER
  if (!orderId || !phone || !amount || !till) {
    return NextResponse.json({ error: 'invalid_request' }, { status: 400 })
  }
  try {
    const { access_token } = await getAccessToken()
    const payload = {
      payment_channel: 'M-PESA',
      till_number: till,
      first_name: first_name ?? 'Customer',
      last_name: last_name ?? 'Customer',
      phone_number: phone,
      email,
      currency: 'KES',
      value: Number(amount),
      metadata: { order_id: orderId },
      callback_url: `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/kopokopo/webhook`
    }
    const { location } = await initiateIncomingPayment(access_token, payload, idempotencyKey(String(orderId)))
    const payment = await prisma.payment.create({
      data: {
        provider: 'kopokopo',
        status: 'Requested',
        amountCents: Math.round(Number(amount) * 100),
        externalId: null,
        locationUrl: location ?? null,
        orderId: String(orderId)
      }
    })
    return NextResponse.json({ ok: true, location, paymentId: payment.id })
  } catch (e: any) {
    return NextResponse.json({ error: String(e?.message || e) }, { status: 500 })
  }
}
