import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Allow everything public by default
  // Protect the quiz static files under /QUIZ and the quiz listing pages under /quiz
  const protectQuiz = pathname.startsWith('/QUIZ') || pathname.startsWith('/quiz')
  const protectAdmin = pathname.startsWith('/admin')

  // Nothing to do for other paths
  if (!protectQuiz && !protectAdmin) return NextResponse.next()

  const userCookie = req.cookies.get('edu_user')?.value

  if (protectQuiz) {
    if (!userCookie) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  if (protectAdmin) {
    const isAdmin = req.cookies.get('edu_admin')?.value === 'true'
    if (!isAdmin) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  // Let middleware run for all paths; it will early-return for public paths.
  matcher: '/:path*',
}
