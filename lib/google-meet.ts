export function resolveSafeGoogleMeetUrl(raw: string | undefined): string | null {
  const trimmed = raw?.trim()
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'https:') return null
    if (parsed.hostname !== 'meet.google.com') return null
    return parsed.toString()
  } catch {
    return null
  }
}
