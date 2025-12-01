import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Ler o cookie "sb-admin-session"
  const session = request.cookies.get('sb-admin-session');

  // 2. Se o cookie não existir, redirecionar para "/login"
  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 3. Se existir, permitir o acesso
  return NextResponse.next();
}

// 4. Aplicar isso apenas em rotas começando com /admin
export const config = {
  matcher: '/admin/:path*',
};