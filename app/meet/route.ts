import { NextRequest, NextResponse } from 'next/server'
import { resolveSafeGoogleMeetUrl } from '@/lib/google-meet'

export async function GET(req: NextRequest) {
  const meetUrl = resolveSafeGoogleMeetUrl(process.env.COACH_GOOGLE_MEET_URL)

  if (!meetUrl) {
    const fallbackUrl = req.nextUrl.clone()
    fallbackUrl.pathname = '/'
    fallbackUrl.search = ''
    return NextResponse.redirect(fallbackUrl, {
      status: 307,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    })
  }

  return NextResponse.redirect(meetUrl, {
    status: 307,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
