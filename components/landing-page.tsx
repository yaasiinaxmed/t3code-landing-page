import Image from 'next/image'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronDown,
  GitFork,
  Globe2,
  Smartphone,
} from 'lucide-react'
import { PlatformDownload } from './platform-download'

const links = {
  home: 'https://t3.codes/',
  docs: 'https://t3.codes/docs',
  web: 'https://app.t3.codes/',
  download: 'https://t3.codes/download',
  github: 'https://github.com/pingdotgg/t3code',
  ios: 'https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824',
  android: 'https://play.google.com/store/apps/details?id=com.t3tools.t3code',
  macStories: 'https://www.macstories.net/stories/macstories-selects-2026-recognizing-the-best-apps-of-the-year/',
}

const languages = [
  ['English', ''], ['Español', '/es'], ['中文', '/zh'], ['Português', '/pt-br'],
  ['Français', '/fr'], ['Deutsch', '/de'], ['日本語', '/ja'], ['한국어', '/ko'],
  ['Polski', '/pl'], ['Русский', '/ru'], ['Svenska', '/sv'],
] as const

const harnesses = [
  { name: 'Claude Code', command: 'claude auth login', image: '/t3/claude.svg' },
  { name: 'Codex CLI', command: 'codex login', image: '/t3/codex.svg' },
  { name: 'OpenCode', command: 'opencode auth login', image: '/t3/opencode.svg' },
  { name: 'Grok Build', command: 'Browser sign-in', image: '/t3/grok.svg' },
  { name: 'Muse Code', command: 'muse login', image: '/t3/muse.svg' },
  { name: 'Antigravity', command: 'Google sign-in', image: '/t3/antigravity.webp' },
]

const mobileScreens = [
  { image: '/t3/phone-threads.webp', alt: 'T3 Code on a phone, listing agent threads from three machines', caption: 'Every agent, every machine, one inbox.' },
  { image: '/t3/phone-thread.webp', alt: 'A T3 Code mobile conversation with a coding agent', caption: 'Talk to the agent, not the laptop.' },
  { image: '/t3/phone-review.webp', alt: 'Reviewing code changes from the T3 Code mobile app', caption: 'Read every line before it ships.' },
  { image: '/t3/phone-terminal.webp', alt: 'A terminal running in the T3 Code mobile app', caption: 'A real terminal, in your pocket.' },
]

const testimonials = [
  { quote: '...I don’t have a horse in this race, so believe me when I say T3 code is freaking transformational.', name: 'Corey Quinn', role: 'Chief Cloud Economist, Duckbill', avatar: 'QuinnyPig.webp', href: 'https://x.com/QuinnyPig/status/2089581739887014376' },
  { quote: "It's like Claude Code if they didn't vibe-code the entire thing", name: 'David Khourshid', role: 'Creator of XState', avatar: 'DavidKPiano.webp', href: 'https://x.com/DavidKPiano/status/2054682983504719930' },
  { quote: '...a bunch of open source devs build a better product than trillion-dollar giants.', name: 'Enes Akar', role: 'Co-founder of Upstash', avatar: 'enesakar.webp', href: 'https://x.com/enesakar/status/2133079607293477329' },
  { quote: 'A voice-to-text dictation app... is really just T3 Code + one prompt. Insane.', name: 'shadcn', role: 'Creator of shadcn/ui', avatar: 'shadcn.webp', href: 'https://x.com/shadcn/status/2114972098515096036' },
  { quote: 'UI/UX rankings: T3 …………… > Codex > AGY > Claude', name: 'Matthew Berman', role: 'AI YouTuber, founder of Forward Future', avatar: 'MatthewBerman.webp', href: 'https://x.com/MatthewBerman/status/2133817355407138832' },
  { quote: 'Sheesh. @t3dotcodes is so good... this time I’m staying for good.', name: 'Tanner Linsley', role: 'Creator of TanStack', avatar: 'tannerlinsley.webp', href: 'https://x.com/tannerlinsley/status/2131876105217097745' },
  { quote: 'Omarchy is going to ship with an installer for T3 Code because it’s a cool project...', name: 'DHH', role: 'Creator of Ruby on Rails', avatar: 'dhh.webp', href: 'https://x.com/dhh/status/2090332565966123041' },
  { quote: 'T3 Code to use all your subs in one place: Anthropic, OpenAI and Gemini.', name: 'Nicolas Zullo', role: 'Makes games with AI', avatar: 'NicolasZu.webp', href: 'https://x.com/NicolasZu/status/2124433220007579860' },
  { quote: 'Been using T3 Code more and really liking it... Would recommend.', name: 'Christian Selig', role: 'Creator of Apollo for Reddit', avatar: 'ChristianSelig.webp', href: 'https://x.com/ChristianSelig/status/2129979997905395751' },
  { quote: 'Heartbreaking: AI-hater has to admit T3 Code is really good.', name: 'winter', role: 'Security researcher', avatar: '_winter_wonders.webp', href: 'https://x.com/_winter_wonders/status/2052350198764970434' },
  { quote: 'Since I’ve started using T3 Code I no longer care which harness is used.', name: 'Michael Arnaldi', role: 'BDFL of Effect', avatar: 'MichaelArnaldi.webp', href: 'https://x.com/MichaelArnaldi/status/2110290227021365720' },
  { quote: '...I found my new IDE and I’m not going back to memory eaters.', name: 'That map guy', role: 'Teaches geospatial skills', avatar: 'milos_gis.webp', href: 'https://x.com/milos_gis/status/2085668795109056980' },
  { quote: 'I spent months of my life and thousands of dollars looking for the best AI coding setup. I’ve finally found it — T3 Code.', name: 'Jarrod Watts', role: 'Lead AI Engineer, Monad', avatar: 'jarrodwatts.webp', href: 'https://x.com/jarrodwatts/status/2119275098997657658' },
  { quote: '...Pls use antigravity and neon in T3 Code it’s great:)', name: 'Evan Otero', role: 'Google DeepMind', avatar: 'EvanOtero.webp', href: 'https://x.com/EvanOtero/status/2129135628130631683' },
  { quote: '...I’ve been using T3 Code quite a lot as my main orchestrator... @theo & team killed it!', name: 'Hassan', role: 'Director of DevEx, Together AI', avatar: 'nutlope.webp', href: 'https://x.com/nutlope/status/2132527865740873807' },
  { quote: 'I installed @t3dotcodes on Friday and it’s actually great? WTF? I’m sorry @theo, I was not familiar with your game.', name: 'Dan McAteer', role: 'Columnist, Latent Space', avatar: 'daniel_mac8.webp', href: 'https://x.com/daniel_mac8/status/2124500273506705442' },
  { quote: '...I genuinely don’t know how I got any work done before T3 Code.', name: 'bigboxSWE', role: 'Dev YouTuber', avatar: 'bigboxSWE.webp', href: 'https://x.com/bigboxSWE/status/2135217191490662817' },
]

const mobileQuotes = [
  { quote: 'The mobile app is what pushed me over the edge. I’ve never been this productive on mobile before.', name: 'Matt Van Horn', role: 'Co-founder of Lyft and June', avatar: 'mvanhorn.webp', href: 'https://x.com/mvanhorn/status/2122862147554447803' },
  { quote: '...I pushed three commits along while mowing the lawn. Incredible.', name: 'Matthew Wilber', role: 'Software engineer, S&P Global', avatar: 'greenzeta.webp', href: 'https://x.com/greenzeta/status/2114006506140020864' },
  { quote: '...fixing bugs in my iPad app, on my iPad... All without leaving the hot tub.', name: 'Kyle Aster', role: 'Helped design GitHub pull requests', avatar: 'kneath.webp', href: 'https://x.com/kneath/status/2130732816958943554' },
]

function ExternalLink({ href, children, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={href} className={className} target="_blank" rel="noreferrer" {...props}>{children}</a>
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href={links.home} aria-label="T3 Code home"><span>T3</span> Code</a>
      <nav className="header-nav" aria-label="Main navigation">
        <details className="language-menu">
          <summary><Globe2 size={13} aria-hidden="true" /> English <ChevronDown size={12} aria-hidden="true" /></summary>
          <div className="language-options" aria-label="Choose language">
            {languages.map(([label, path]) => <a key={label} href={`https://t3.codes${path}`} lang={path === '/zh' ? 'zh' : undefined}>{label}</a>)}
          </div>
        </details>
        <ExternalLink href={links.docs}>Docs</ExternalLink>
        <ExternalLink href={links.web}>Web app</ExternalLink>
        <ExternalLink href={links.download}>Download</ExternalLink>
        <ExternalLink className="star-link" href={links.github}><GitFork size={13} aria-hidden="true" /> 108k+ GitHub stars</ExternalLink>
      </nav>
    </header>
  )
}

function HeroArt() {
  return (
    <div className="hero-art" aria-label="T3 Code desktop and mobile app preview">
      <div className="hero-desktop"><Image src="/t3/desktop.webp" alt="T3 Code running Claude, Codex, Muse, and Gemini subagents in one thread" width={526} height={329} priority /></div>
      <div className="hero-phone"><Image src="/t3/phone-threads.webp" alt="T3 Code on a phone, listing agent threads from three machines" width={195} height={424} priority /></div>
      <div className="floating-harness floating-claude"><Image src="/t3/claude.svg" alt="Claude Code" width={48} height={48} /></div>
      <div className="floating-harness floating-codex"><Image src="/t3/codex.svg" alt="Codex" width={43} height={43} /></div>
      <div className="floating-harness floating-muse"><Image src="/t3/muse.svg" alt="Muse Code" width={42} height={42} /></div>
      <div className="floating-harness floating-antigravity"><Image src="/t3/antigravity.webp" alt="Antigravity" width={48} height={48} /></div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">The best way to<br />manage your<br />agents.</h1>
        <p>Built for your computers, your agents, and <strong>your subscriptions.</strong> T3 Code works with everything.</p>
        <div className="download-row">
          <PlatformDownload />
          <div className="platform-links">
            <ExternalLink href={links.ios}><Smartphone size={13} aria-hidden="true" /> iOS</ExternalLink>
            <ExternalLink href={links.android}><Smartphone size={13} aria-hidden="true" /> Android</ExternalLink>
            <ExternalLink href={links.github}><GitFork size={14} aria-hidden="true" /> Steal our code</ExternalLink>
          </div>
        </div>
        <div className="award-note">
          <div className="award-title"><Award size={30} strokeWidth={1.5} aria-hidden="true" /><div><strong>App of the Year</strong><ExternalLink href={links.macStories}>MacStories Selects 2026</ExternalLink></div><Award size={30} strokeWidth={1.5} aria-hidden="true" /></div>
          <blockquote>“Everything we do these days...<br />begins in T3 Code.”</blockquote>
          <ExternalLink className="award-credit" href={links.macStories}><Image src="/t3/viticci.webp" alt="" width={20} height={20} /> Federico Viticci, MacStories</ExternalLink>
        </div>
      </div>
      <HeroArt />
    </section>
  )
}

function Harnesses() {
  return (
    <section className="harnesses-section" aria-labelledby="harnesses-title">
      <div className="section-wrap">
        <h2 id="harnesses-title">Bring your<br /><span>own sub.</span></h2>
        <ul className="harness-grid">
          {harnesses.map((harness) => (
            <li className="harness" key={harness.name}>
              <div className="harness-mark"><Image src={harness.image} alt="" width={58} height={58} /></div>
              <strong>{harness.name}</strong><code>{harness.command}</code>
            </li>
          ))}
        </ul>
        <p className="harness-note">No keys resold. No quota caps. Switch models mid-thread. More harnesses shipping weekly.</p>
      </div>
    </section>
  )
}

function Workflow() {
  return (
    <section className="workflow-section" aria-labelledby="workflow-title">
      <div className="section-wrap">
        <h2 id="workflow-title">Use all your agents and<br />all your computers together</h2>
        <div className="workflow-demo">
          <div className="prompt-card"><span className="prompt-avatar">T3</span><p>I like your proposal. Have <span className="inline-agent"><Image src="/t3/claude.svg" alt="" width={20} height={20} /> Astra</span> review it and <span className="inline-agent"><Image src="/t3/antigravity.webp" alt="" width={20} height={20} /> Neon</span> build it on <span className="inline-agent">▣ Mac mini</span></p><ArrowRight size={19} aria-hidden="true" /></div>
          <div className="machine-grid">
            <div className="machine-card"><span className="machine-label">Linux box</span><ol><li><span className="agent-chip">Opus</span><span>Asks Astra for a review</span></li><li><span className="agent-chip">Astra</span><span>Finds a hole in the plan</span></li><li><span className="agent-chip">Opus</span><span>Fixes it, then sends it to Neon</span></li></ol></div>
            <div className="machine-card"><span className="machine-label">Mac mini</span><ol><li><span className="agent-chip">Neon</span><span>Builds it</span></li></ol></div>
            <div className="machine-card machine-phone"><span className="machine-label">Your phone</span><ol><li><span className="agent-chip done">Done</span><span>It&apos;s built and ready to try.</span></li></ol></div>
          </div>
          <div className="workflow-footer"><span>One conversation. Every machine.</span><span className="live-indicator"><i /> Live updates across your devices</span></div>
        </div>
      </div>
    </section>
  )
}

function MobileShowcase() {
  return (
    <section className="mobile-section" aria-labelledby="mobile-title">
      <div className="section-wrap">
        <h2 id="mobile-title">Our mobile app wins awards,<br />theirs are still loading</h2>
        <div className="phone-gallery" aria-label="T3 Code mobile app screens" tabIndex={0}>
          {mobileScreens.map((screen, index) => (
            <figure className={`phone-figure phone-figure-${index + 1}`} key={screen.image}>
              <figcaption>{screen.caption}</figcaption>
              <div className="phone-frame"><Image src={screen.image} alt={screen.alt} width={290} height={630} loading="lazy" /></div>
            </figure>
          ))}
          <Image className="live-activity" src="/t3/live-activity.webp" alt="Lock Screen Live Activity: three active agents, two need attention" width={290} height={120} loading="lazy" />
        </div>
        <div className="mobile-quotes">
          {mobileQuotes.map((quote) => (
            <ExternalLink className="quote-card mobile-quote" href={quote.href} key={quote.name}>
              <p>{quote.quote}</p><span className="quote-author"><Image src={`/t3/${quote.avatar}`} alt="" width={25} height={25} /><span><strong>{quote.name}</strong><small>{quote.role}</small></span><ArrowUpRight size={14} aria-hidden="true" /></span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  )
}

function AwardQuote() {
  return (
    <section className="award-quote-section">
      <div className="section-wrap award-quote-wrap">
        <blockquote>...an incredibly <span>powerful, fast, provider-agnostic app</span> that lets you work with any coding agent of your choice, has the best remote control experience for iOS we’ve ever seen, and is consistently outpacing and outclassing the desktop products of larger AI labs with their infinite budgets. All of this, while being <span>free and open source</span>...</blockquote>
        <ExternalLink className="quote-author award-quote-author" href={links.macStories}><Image src="/t3/viticci.webp" alt="" width={32} height={32} /><span><strong>Federico Viticci</strong><small>App of the Year, MacStories Selects 2026</small></span><ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section className="community-section" aria-labelledby="community-title">
      <div className="section-wrap">
        <h2 id="community-title">Tolerated by over<br /><span>500,000 devs</span></h2>
        <div className="testimonial-grid">
          {testimonials.map((quote) => (
            <ExternalLink className="quote-card" href={quote.href} key={quote.name}>
              <p>{quote.quote}</p><span className="quote-author"><Image src={`/t3/${quote.avatar}`} alt="" width={25} height={25} loading="lazy" /><span><strong>{quote.name}</strong><small>{quote.role}</small></span><ArrowUpRight size={13} aria-hidden="true" /></span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  )
}

function OpenSource() {
  return (
    <section className="opensource-section" aria-labelledby="opensource-title">
      <div className="section-wrap opensource-grid">
        <ExternalLink className="quote-card side-quote" href="https://x.com/VicVijayakumar/status/2124623470755549661">
          <p>I was raving about @t3dotcodes at work and this guy said “but I really dislike Theo” — which is fair — and I had to be like okay you should download the project off of github and change it and I bet Theo just hates that</p>
          <span className="quote-author"><Image src="/t3/VicVijayakumar.webp" alt="" width={25} height={25} loading="lazy" /><span><strong>Vic Vijayakumar</strong><small>Principal engineer</small></span><ArrowUpRight size={13} aria-hidden="true" /></span>
        </ExternalLink>
        <div className="opensource-copy">
          <span className="eyebrow">OPEN SOURCE · MIT LICENSED</span>
          <h2 id="opensource-title">If you don&apos;t like something,<br /><span>fork it.</span></h2>
          <p className="opensource-lede">Every line is open source.</p>
          <p><strong>Change the UI.</strong> Restyle every surface to match your taste. <strong>Add an agent.</strong> Wire in your own tools, models, and flows. <strong>Ship your own build.</strong> Self-host it, or ship it under your own name.</p>
          <div className="terminal-card" aria-label="Terminal commands to fork and run T3 Code">
            <p><span>$</span> gh repo fork pingdotgg/t3code --clone</p>
            <p className="terminal-success">✓ Cloned t3code into ./t3code</p>
            <p><span>$</span> cd t3code &amp;&amp; vp install</p>
            <p className="terminal-success">✓ 1 284 packages installed</p>
            <p><span>$</span> vp run dev</p>
            <p className="terminal-success">▲ T3 Code dev server → http://localhost:4001</p>
          </div>
          <ExternalLink className="outline-link" href={links.github}><GitFork size={15} aria-hidden="true" /> Steal our code (legally) <ArrowUpRight size={13} aria-hidden="true" /></ExternalLink>
        </div>
        <ExternalLink className="quote-card side-quote" href="https://x.com/ryanflorence/status/2129248790091870421">
          <p>And my coding harness, R3, is complete, and it&apos;s glorious. Thanks for open sourcing it @theo</p>
          <span className="quote-author"><Image src="/t3/ryanflorence.webp" alt="" width={25} height={25} loading="lazy" /><span><strong>Ryan Florence</strong><small>Co-creator of React Router and Remix</small></span><ArrowUpRight size={13} aria-hidden="true" /></span>
        </ExternalLink>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="wordmark" href={links.home}><span>T3</span> Code</a>
        <span className="copyright">© 2026 T3 Tools Inc · MIT licensed</span>
        <nav aria-label="Footer navigation">
          <ExternalLink href={links.github}>GitHub</ExternalLink>
          <ExternalLink href="https://discord.gg/jn4EGJjrvv">Discord</ExternalLink>
          <ExternalLink href={links.docs}>Docs</ExternalLink>
          <ExternalLink href={links.download}>Download</ExternalLink>
          <ExternalLink href={links.ios}>iOS app</ExternalLink>
          <ExternalLink href={links.android}>Android app</ExternalLink>
          <ExternalLink href="https://t3.codes/terms-of-service">Terms</ExternalLink>
          <ExternalLink href="https://t3.codes/privacy-policy">Privacy</ExternalLink>
          <ExternalLink href="https://t3.codes/security-policy">Security</ExternalLink>
          <a href="#top"><ArrowDown className="back-to-top-icon" size={12} aria-hidden="true" /> Top</a>
        </nav>
      </div>
    </footer>
  )
}

export function LandingPage() {
  return (
    <main className="landing-page" id="top">
      <div className="page-wrap">
        <Header />
        <Hero />
        <Harnesses />
        <Workflow />
        <MobileShowcase />
        <AwardQuote />
        <Community />
        <OpenSource />
        <section className="final-cta" aria-labelledby="final-title">
          <div className="final-copy"><h2 id="final-title">Your agents deserve<br />better than a terminal.</h2><div className="final-actions"><PlatformDownload /><div className="platform-links"><ExternalLink href={links.ios}><Smartphone size={13} aria-hidden="true" /> iOS</ExternalLink><ExternalLink href={links.android}><Smartphone size={13} aria-hidden="true" /> Android</ExternalLink></div></div></div>
          <div className="final-harnesses" aria-hidden="true">{harnesses.slice(0, 4).map((harness) => <span className="final-harness" key={harness.name}><Image src={harness.image} alt="" width={49} height={49} /></span>)}</div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
