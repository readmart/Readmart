import { prisma } from '@/lib/prisma'
import { TestToastButton } from '@/components/TestToastButton'

export default async function Page() {
  const books = await prisma.book.findMany({
    orderBy: { title: 'asc' }
  })

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">
        <span className="text-brand-blue">READ</span>{' '}
        <span className="text-brand-orange">MART</span>
      </h1>
      <p className="text-brand-gray">Home of Reads</p>
      <div className="mt-4">
        <TestToastButton />
      </div>
      <section className="mt-6">
        <h2 className="text-xl font-semibold">Books</h2>
        <ul className="mt-2 space-y-2">
          {books.map((b) => (
            <li key={b.id} className="rounded border p-3">
              <div className="font-medium">{b.title}</div>
              <div className="text-sm text-brand-gray">{b.author}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
