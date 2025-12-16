import { NextResponse } from 'next/server'
import { verifySignature } from '@/lib/kopokopo'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const raw = new Uint8Array(await req.arrayBuffer())
  const sig = req.headers.get('X-KopoKopo-Signature') || req.headers.get('x-kopokopo-signature')
  const ok = verifySignature(raw, sig)
  if (!ok) return NextResponse.json({ error: 'invalid_signature' }, { status: 401 })

  let payload: any
  try {
    payload = JSON.parse(Buffer.from(raw).toString('utf8'))
  } catch {
    payload = { raw: Buffer.from(raw).toString('utf8') }
  }

  const type = payload?.data?.type ?? 'incoming_payment'
  const attributes = payload?.data?.attributes
  const reference = attributes?.event?.resource?.reference
  const amount = attributes?.event?.resource?.amount
  const status = attributes?.status
  const meta = attributes?.metadata

  let paymentId: string | undefined = undefined
  if (meta?.order_id) {
    const p = await prisma.payment.findFirst({
      where: { orderId: String(meta.order_id) },
      orderBy: { createdAt: 'desc' }
    })
    if (p) {
      paymentId = p.id
      await prisma.payment.update({
        where: { id: p.id },
        data: {
          status: String(status ?? 'Unknown'),
          externalId: reference ? String(reference) : p.externalId ?? null,
          amountCents: amount ? Math.round(Number(amount) * 100) : p.amountCents
        }
      })
    }
  }

  await prisma.kopoKopoEvent.create({
    data: {
      type: String(type),
      payload,
      signature: sig || null,
      paymentId
    }
  })

  return NextResponse.json({ ok: true })
}
