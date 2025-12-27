import { NextResponse } from 'next/server';

// This is a MOCK middleware demonstration.
// In a real app with HttpOnly cookies, we would check for the token here.
// Since we are using localStorage for this specific requirement, 
// strict protection is handled in the DashboardLayout (Client-Side).

export function middleware(request) {
  // Example logic:
  // const token = request.cookies.get('pulse_token');
  // if (!token && request.nextUrl.pathname.startsWith('/admin')) {
  //   return NextResponse.redirect(new URL('/login', request.url));
  // }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/employee/:path*', '/client/:path*'],
};
