import { Cta, Fork, SiteFooter, Wall } from './landing/closing'
import { Harnesses } from './landing/harnesses'
import { Hero } from './landing/hero'
import { Phones } from './landing/phones'
import { Praise } from './landing/praise'
import { Relay } from './landing/relay'
import { SiteHeader } from './landing/site-header'

export function LandingPage() {
  return (
    <div className="page" id="top">
      <SiteHeader />
      <main>
        <Hero />
        <Harnesses />
        <Relay />
        <Phones />
        <Praise />
        <Wall />
        <Fork />
        <Cta />
      </main>
      <SiteFooter />
    </div>
  )
}
