import { NextResponse, type NextRequest } from 'next/server';

const LEGACY_STORE_QUERY_PARAMS = ['brand', 'category'] as const;
const CANONICAL_HOST = 'glastor.es';

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase();
  const isWww = host === `www.${CANONICAL_HOST}`;
  const { nextUrl } = request;
  const hasLegacyParam =
    nextUrl.pathname === '/' &&
    LEGACY_STORE_QUERY_PARAMS.some((param) => nextUrl.searchParams.has(param));

  if (!isWww && !hasLegacyParam) {
    return NextResponse.next();
  }

  const target = nextUrl.clone();
  if (isWww) {
    target.protocol = 'https:';
    target.hostname = CANONICAL_HOST;
    target.port = '';
  }

  if (hasLegacyParam) {
    for (const param of LEGACY_STORE_QUERY_PARAMS) {
      target.searchParams.delete(param);
    }
  }

  return NextResponse.redirect(target, 301);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api/).*)'],
};
