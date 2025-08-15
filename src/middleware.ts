import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const session = await auth();
  const isAuth = !!session?.user;
  const isAuthRoute = req.nextUrl.pathname.startsWith('/sign-in');

  if (!isAuth && !isAuthRoute) return NextResponse.redirect(new URL('/sign-in', req.url));
  if (isAuth && isAuthRoute) return NextResponse.redirect(new URL('/', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/', '/leads/:path*', '/contacts/:path*', '/pipeline', '/sign-in'] };
