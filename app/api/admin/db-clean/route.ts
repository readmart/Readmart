import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  const role = (session as any)?.role
  if (!session || (role !== 'admin' && role !== 'founder')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const { execute = false } = await req.json().catch(() => ({ execute: false }))
  const duplicateReviews = await prisma.review.groupBy({
    by: ['userId', 'bookId'],
    _count: { _all: true },
    having: { _count: { _all: { gt: 1 } } },
  })
  const stalePayments = await prisma.payment.findMany({
    where: { status: 'Requested', createdAt: { lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } },
    select: { id: true },
  })
  if (!execute) {
    return NextResponse.json({
      dryRun: true,
      delete: {
        duplicateReviews: duplicateReviews.length,
        stalePayments: stalePayments.length,
      },
    })
  }
  const result = await prisma.$transaction(async (tx) => {
    let removedDup = 0
    for (const dup of duplicateReviews) {
      const keep = await tx.review.findFirst({ where: { userId: dup.userId, bookId: dup.bookId }, orderBy: { createdAt: 'asc' } })
      const removed = await tx.review.deleteMany({
        where: { userId: dup.userId, bookId: dup.bookId, id: { not: keep?.id } },
      })
      removedDup += removed.count
    }
    const removedStale = await tx.payment.deleteMany({
      where: { id: { in: stalePayments.map((p) => p.id) } },
    })
    return { removedDuplicateReviews: removedDup, removedStalePayments: removedStale.count }
  })
  return NextResponse.json({ execute: true, ...result })
}
