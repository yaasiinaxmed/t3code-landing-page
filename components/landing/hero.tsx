import Image from 'next/image'
import { harnesses, links } from './content'
import { DownloadButtons } from './download-buttons'
import { LaurelIcon } from './icons'
import { LogoPhysics } from './logo-physics'
import { Phone } from './phone'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* This is where the logos start. LogoPhysics reads these spots and lets copies fall. */}
      <div className="hero-float" aria-hidden="true">
        {harnesses.map(({ id, icon }) => (
          <span className="hero-float-mark" data-harness={id} key={id}>
            <span className="hero-float-card"><Image src={icon} alt="" width={90} height={90} loading="eager" draggable={false} /></span>
          </span>
        ))}
      </div>
      <LogoPhysics />

      <div className="hero-copy">
        <h1 id="hero-title" data-rise>
          <span>The best way to</span> <span>manage your</span> <span>agents.</span>
        </h1>
        <p data-rise style={delay(90)}>Built for your computers, your agents, and <strong>your subscriptions</strong>. T3 Code works with everything.</p>
        <div className="actions">
          <div data-rise style={delay(180)}><DownloadButtons withSource /></div>
          <div className="award" data-rise style={delay(240)}>
            <span className="wreath">
              <LaurelIcon className="laurel" />
              <span>
                <strong>App of the Year</strong>
                <a href={links.macStories} target="_blank" rel="noopener noreferrer">MacStories Selects 2026</a>
              </span>
              <LaurelIcon className="laurel laurel--right" />
            </span>
            <span className="said">
              <q>{'Everything we do these days...\nbegins in T3 Code.'}</q>
              <a className="who" href={links.macStories} target="_blank" rel="noopener noreferrer">
                <Image src="/t3/viticci.webp" alt="" width={22} height={22} />
                Federico Viticci, MacStories
              </a>
            </span>
          </div>
        </div>
      </div>

      <div className="hero-stage">
        <div className="hero-desktop tilt">
          <Image src="/t3/desktop.webp" alt="T3 Code running Claude, Codex, Muse, and Gemini subagents in one thread" width={2880} height={1800} priority />
        </div>
        <div className="hero-phone tilt">
          <Phone screen="threads" alt="T3 Code on a phone, listing agent threads from three machines" eager />
        </div>
      </div>
    </section>
  )
}
