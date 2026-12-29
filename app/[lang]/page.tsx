import KineticIntro from '@/components/KineticIntro'
import { Hero } from '@/components/hero'
import { FeaturedPlayers } from '@/components/featured-players'
import { Achievements } from '@/components/achievements'
import { pageMetadata } from '@/lib/site-metadata'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return pageMetadata(lang)
}

export default function Page() {
  return (
    <>
      <KineticIntro />
      <Hero />
      <FeaturedPlayers />
      <Achievements />
    </>
  )
}

