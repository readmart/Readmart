import { NextResponse } from 'next/server'

export async function GET() {
  const spec = {
    openapi: '3.0.0',
    info: { title: 'Read Mart API', version: '1.0.0' },
    paths: {
      '/api/health': { get: { summary: 'Health', responses: { '200': { description: 'OK' } } } },
      '/api/books': { get: { summary: 'List books', responses: { '200': { description: 'Books' } } } },
      '/api/payments/mpesa': { post: { summary: 'Initiate mpesa', responses: { '501': { description: 'Not implemented' } } } },
      '/api/kopokopo/stk': { post: { summary: 'Initiate KopoKopo STK', responses: { '200': { description: 'Initiated' }, '400': { description: 'Invalid' }, '500': { description: 'Server error' } } } },
      '/api/kopokopo/webhook': { post: { summary: 'KopoKopo webhook', responses: { '200': { description: 'OK' }, '401': { description: 'Invalid signature' } } } },
      '/api/auth': { get: { summary: 'NextAuth', responses: { '200': { description: 'Auth' } } } }
    }
  }
  return NextResponse.json(spec)
}
