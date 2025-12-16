import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import type { Prisma } from '@prisma/client'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  const role = (session as any)?.role
  if (!session || (role !== 'admin' && role !== 'founder')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const { execute = false } = await req.json().catch(() => ({ execute: false }))
  const allReviews = await prisma.review.findMany({ select: { id: true, userId: true, bookId: true, createdAt: true } })
  const map = new Map<string, { id: string; createdAt: Date; userId: string; bookId: string }[]>()
  for (const r of allReviews) {
    const key = `${r.userId}:${r.bookId}`
    const arr = map.get(key) || []
    arr.push({ id: r.id, createdAt: r.createdAt, userId: r.userId, bookId: r.bookId })
    map.set(key, arr)
  }
  const duplicateReviews: { key: string; count: number; ids: string[]; userId: string; bookId: string }[] = []
  for (const [key, arr] of map.entries()) {
    if (arr.length > 1) {
      duplicateReviews.push({ key, count: arr.length, ids: arr.map((a) => a.id), userId: arr[0].userId, bookId: arr[0].bookId })
    }
  }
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
  const result = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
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
