import type { Metadata } from 'next'
import ForgeLaunchPage from '@/components/ForgeLaunchPage'

export const metadata: Metadata = {
  title: 'Forge Athletic | Remote Strength & Conditioning via NASM Edge',
  description:
    'Remote strength and conditioning built around your calendar. Years of 1-on-1 coaching, delivered through NASM Edge with weekly adjustments—not a recycled PDF. Founding spots open January.',
  openGraph: {
    title: 'Forge Athletic | Remote Strength & Conditioning via NASM Edge',
    description:
      'Years of 1-on-1 coaching, delivered through NASM Edge with weekly adjustments—not a recycled PDF. Founding spots open January.',
    images: ['/images/brand/forge-crest-mark.png'],
  },
}

export default function Home() {
  return <ForgeLaunchPage />
}
