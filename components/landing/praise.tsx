'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { harnesses, links } from './content'
import { GithubIcon } from './icons'

export function Praise() {
  const quote = useRef<HTMLQuoteElement>(null)

  // Each thing drops into the sentence once, when its line comes into view.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add('is-in')
        observer.unobserve(target)
      }
    }, { rootMargin: '0px 0px -18% 0px' })
    for (const thing of quote.current!.querySelectorAll('.thing')) observer.observe(thing)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="praise">
      {/* The words are an exact cut from the article. The objects are only decoration. */}
      <blockquote ref={quote}>
        ...an incredibly <b>powerful, fast, <span className="keep">provider-agnostic</span></b> app that lets you work with{' '}
        <b>any coding <span className="keep">agent<span className="thing agents" aria-hidden="true">
          {harnesses.map(({ id, icon }) => <i key={id}><Image src={icon} alt="" width={36} height={36} /></i>)}
        </span></span></b> of your choice, has{' '}
        <b>the best remote control experience for <span className="keep">iOS<span className="thing app-icon" aria-hidden="true">
          <i><Image src="/t3/icon.webp" alt="" width={64} height={64} /></i>
        </span></span></b> we’ve ever seen, and is <b>consistently outpacing and outclassing</b> the desktop products of larger AI labs with their infinite budgets. All of this, while being{' '}
        <b>free and open <span className="keep">source<span className="thing github" aria-hidden="true"><i><GithubIcon /></i></span></span></b>...
      </blockquote>
      <a className="praise-by" href={links.macStories} target="_blank" rel="noopener noreferrer">
        <Image src="/t3/viticci.webp" alt="" width={40} height={40} />
        <span><strong>Federico Viticci</strong><br />App of the Year, MacStories Selects 2026</span>
      </a>
    </section>
  )
}
