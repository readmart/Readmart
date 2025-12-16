'use client'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="text-2xl font-bold text-red-600">Something went wrong</h1>
      <p className="mt-2 text-brand-gray">{error.message}</p>
      <button className="mt-4 rounded bg-brand-orange px-4 py-2 text-white" onClick={() => reset()}>
        Try again
      </button>
    </main>
  )
}
