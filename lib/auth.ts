import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        if (
          credentials.email === 'admin@example.com' &&
          credentials.password === 'password'
        ) {
          return { id: 'admin', name: 'Founder', email: credentials.email, role: 'admin' as const }
        }
        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role ?? 'user'
      }
      return token
    },
    async session({ session, token }) {
      ;(session as any).role = token.role
      return session
    }
  },
  pages: {
    signIn: '/login'
  }
}
