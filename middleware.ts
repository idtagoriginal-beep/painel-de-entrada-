import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Ler o cookie "sb-admin-session"
  const session = request.cookies.get('sb-admin-session')

  // Se o cookie estiver vazio ou não existir -> redirecionar para /login
  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Se o cookie existir -> permitir acesso normalmente
  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*',
}