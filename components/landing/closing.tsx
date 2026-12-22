import Image from 'next/image'
import { harnesses, links, wall } from './content'
import { DownloadButtons } from './download-buttons'
import { GithubIcon } from './icons'
import { TweetLink } from './tweet-link'

export function Wall() {
  return (
    <section className="wall" aria-labelledby="wall-title">
      <h2 id="wall-title">Tolerated by over 500,000 devs</h2>
      <div className="wall-columns">
        {wall.map((column, index) => (
          <div key={index}>
            {column.map(({ handle, size }) => <div className="tilt" data-size={size} key={handle}><TweetLink handle={handle} /></div>)}
          </div>
        ))}
      </div>
    </section>
  )
}

export function Fork() {
  return (
    <section className="fork" aria-labelledby="fork-title">
      <div className="loud tilt"><TweetLink handle="VicVijayakumar" /></div>
      <div className="fork-copy">
        <h2 id="fork-title">If you don&apos;t like something, fork it.</h2>
        <p className="lead">Every line is open source.</p>
        <p>
          <strong>Change the UI.</strong> Restyle every surface to match your taste.{' '}
          <strong>Add an agent.</strong> Wire in your own tools, models, and flows.{' '}
          <strong>Ship your own build.</strong> Self-host it, or ship it under your own name.
        </p>
        <a className="source" href={links.github} target="_blank" rel="noopener noreferrer"><GithubIcon />Steal our code (legally)</a>
        <div className="fork-quote"><TweetLink handle="ryanflorence" /></div>
      </div>
    </section>
  )
}

export function Cta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <h2 id="cta-title"><span>Your agents deserve</span> <span>better than a terminal.</span></h2>
      <DownloadButtons />
      <div className="pile" aria-hidden="true">
        {harnesses.map(({ id, icon }) => <span data-harness={id} key={id}><Image src={icon} alt="" width={68} height={68} /></span>)}
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="/t3/icon.webp" alt="" width={20} height={20} />
          <span>© 2026 T3 Tools Inc · MIT licensed</span>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={links.discord} target="_blank" rel="noopener noreferrer">Discord</a>
          <a href={links.docs}>Docs</a>
          <a href={links.download}>Download</a>
          <a href={links.ios} target="_blank" rel="noopener noreferrer">iOS app</a>
          <a href={links.android} target="_blank" rel="noopener noreferrer">Android app</a>
          <a href={links.terms}>Terms</a>
          <a href={links.privacy}>Privacy</a>
          <a href={links.security}>Security</a>
        </nav>
      </div>
    </footer>
  )
}
