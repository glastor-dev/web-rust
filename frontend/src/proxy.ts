import { NextResponse, type NextRequest } from 'next/server';

const LEGACY_STORE_QUERY_PARAMS = ['brand', 'category'] as const;

export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const hasLegacyParam = LEGACY_STORE_QUERY_PARAMS.some((param) => nextUrl.searchParams.has(param));

  if (!hasLegacyParam) {
    return NextResponse.next();
  }

  const cleanUrl = nextUrl.clone();
  for (const param of LEGACY_STORE_QUERY_PARAMS) {
    cleanUrl.searchParams.delete(param);
  }

  return NextResponse.redirect(cleanUrl, 301);
}

export const config = {
  matcher: ['/'],
};
