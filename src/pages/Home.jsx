import { PageShell } from '../components/layout/PageShell'
import { Hero } from '../components/sections/home/Hero'
import { Claim } from '../components/sections/home/Claim'
import { Projects } from '../components/sections/home/Projects'
import { Skills } from '../components/sections/home/Skills'
import { Journey } from '../components/sections/home/Journey'
import { Contact } from '../components/sections/home/Contact'

export function Home() {
  return (
    <PageShell>
      <Hero />
      <Claim />
      <Projects />
      <Skills />
      <Journey />
      <Contact />
    </PageShell>
  )
}
