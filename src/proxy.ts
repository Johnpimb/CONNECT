import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname } = request.nextUrl;

  // Autoriser les fichiers statiques et l'API
  if (
    pathname.startsWith('/_next') || 
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const isAuthPage = pathname.startsWith('/login');

  if (!token && !isAuthPage && pathname !== '/') {
    console.log(`[Proxy] Accès refusé à ${pathname}, redirection vers /login`);
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (token && isAuthPage) {
    console.log(`[Proxy] Utilisateur déjà connecté, redirection vers /dashboard`);
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }


  return NextResponse.next();
}


export const config = {
  matcher: ['/dashboard/:path*', '/heures/:path*', '/km/:path*', '/collecte/:path*', '/absences/:path*', '/utilisateurs/:path*', '/login'],
};
