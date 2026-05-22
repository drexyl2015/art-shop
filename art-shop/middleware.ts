import { NextRequest, NextResponse } from 'next/server';

const COOKIE = 'art_session';

function hexToBytes(hex: string): Uint8Array {
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    arr[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return arr;
}

function base64urlDecode(str: string): string {
  const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=');
  return atob(padded);
}

async function verifyToken(token: string): Promise<boolean> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig || sig.length !== 64) return false;
  try {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );
    const valid = await crypto.subtle.verify(
      'HMAC', key, hexToBytes(sig).buffer as ArrayBuffer, new TextEncoder().encode(payload)
    );
    if (!valid) return false;
    const { exp } = JSON.parse(base64urlDecode(payload));
    return Math.floor(Date.now() / 1000) < exp;
  } catch {
    return false;
  }
}

export const config = {
  matcher: ['/studio/:path*', '/admin/:path*'],
};

export default async function middleware(req: NextRequest) {
  const token = req.cookies.get(COOKIE)?.value;
  if (token && await verifyToken(token)) return NextResponse.next();
  const loginUrl = new URL('/login', req.url);
  loginUrl.searchParams.set('next', req.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}
