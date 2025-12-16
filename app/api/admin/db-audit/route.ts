import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  const role = (session as any)?.role
  if (!session || (role !== 'admin' && role !== 'founder')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const [users, books, orders, orderItems, reviewsCount, payments, events] = await Promise.all([
    prisma.user.count(),
    prisma.book.count(),
    prisma.order.count(),
    prisma.orderItem.count(),
    prisma.review.count(),
    prisma.payment.count(),
    prisma.kopoKopoEvent.count(),
  ])
  const allReviews = await prisma.review.findMany({ select: { id: true, userId: true, bookId: true, createdAt: true } })
  const map = new Map<string, { id: string; createdAt: Date }[]>()
  for (const r of allReviews) {
    const key = `${r.userId}:${r.bookId}`
    const arr = map.get(key) || []
    arr.push({ id: r.id, createdAt: r.createdAt })
    map.set(key, arr)
  }
  const duplicateReviews = []
  for (const [key, arr] of map.entries()) {
    if (arr.length > 1) {
      duplicateReviews.push({ key, count: arr.length, ids: arr.map((a) => a.id) })
    }
  }
  const stalePayments = await prisma.payment.findMany({
    where: { status: 'Requested', createdAt: { lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } },
    select: { id: true },
  })
  return NextResponse.json({
    counts: { users, books, orders, orderItems, reviews: reviewsCount, payments, events },
    candidates: {
      duplicateReviews,
      stalePayments,
    },
  })
}
