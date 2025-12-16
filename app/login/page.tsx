'use client'
import { signIn } from 'next-auth/react'

export default function LoginPage() {
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement)?.value
    const password = (form.elements.namedItem('password') as HTMLInputElement)?.value
    await signIn('credentials', { email, password, callbackUrl: '/dashboard' })
  }
  return (
    <form className="mx-auto max-w-sm p-6 space-y-4" onSubmit={onSubmit}>
      <h1 className="text-2xl font-bold">Login</h1>
      <input name="email" type="email" placeholder="Email" className="w-full rounded border p-2" />
      <input name="password" type="password" placeholder="Password" className="w-full rounded border p-2" />
      <button className="rounded bg-brand-blue px-4 py-2 font-semibold text-white" type="submit">Sign In</button>
      <p className="text-sm text-brand-gray">Use admin@example.com / password</p>
    </form>
  )
}
