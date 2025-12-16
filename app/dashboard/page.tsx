import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Founder Dashboard</h1>
      {!session ? (
        <p className="text-brand-gray mt-2">You must be signed in</p>
      ) : (
        <p className="text-brand-gray mt-2">Welcome, {session.user?.email}</p>
      )}
    </main>
  )
}
