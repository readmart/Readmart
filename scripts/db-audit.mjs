import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
const days = 30
const report = await (async () => {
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
  const map = new Map()
  for (const r of allReviews) {
    const key = `${r.userId}:${r.bookId}`
    const arr = map.get(key) || []
    arr.push(r)
    map.set(key, arr)
  }
  const duplicateReviews = []
  for (const [key, arr] of map.entries()) {
    if (arr.length > 1) {
      duplicateReviews.push({ key, count: arr.length, ids: arr.map((a) => a.id) })
    }
  }
  const stalePayments = await prisma.payment.findMany({
    where: { status: 'Requested', createdAt: { lt: new Date(Date.now() - days * 24 * 60 * 60 * 1000) } },
    select: { id: true },
  })
  return {
    counts: { users, books, orders, orderItems, reviews: reviewsCount, payments, events },
    candidates: { duplicateReviews, stalePayments },
  }
})()
console.log(JSON.stringify({ ok: true, report }))
await prisma.$disconnect()
