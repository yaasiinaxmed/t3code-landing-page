'use client'

import { useEffect, useRef } from 'react'
import { Check, ChevronDown, Globe, Star } from 'lucide-react'
import { languages, links } from './content'
import { T3Mark } from './icons'

export function SiteHeader() {
  const nav = useRef<HTMLElement>(null)
  const picker = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const listeners = new AbortController()
    const { signal } = listeners

    const onScroll = () => nav.current?.classList.toggle('is-scrolled', scrollY > 12)
    addEventListener('scroll', onScroll, { passive: true, signal })
    onScroll()

    // <details> does not close itself on outside clicks or Escape.
    const details = picker.current!
    const close = () => { details.open = false }
    document.addEventListener('click', (event) => {
      if (!details.contains(event.target as Node)) close()
    }, { signal })
    details.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !details.open) return
      close()
      details.querySelector('summary')?.focus()
    }, { signal })
    details.addEventListener('focusout', (event) => {
      const next = event.relatedTarget as Node | null
      if (next && !details.contains(next)) close()
    }, { signal })

    return () => listeners.abort()
  }, [])

  return (
    <nav className="nav" ref={nav} aria-label="Main navigation">
      <div className="nav-inner">
        <a className="nav-brand" href="#top" aria-label="T3 Code home">
          <T3Mark className="nav-brand-mark" />
          <span className="nav-brand-name">Code</span>
        </a>
        <div className="nav-right">
          <details className="nav-lang" ref={picker}>
            <summary className="nav-lang-trigger" aria-label="Language">
              <Globe size={14} strokeWidth={1.6} aria-hidden="true" />
              <span className="nav-lang-current">English</span>
              <ChevronDown className="nav-lang-chevron" size={12} strokeWidth={1.7} aria-hidden="true" />
            </summary>
            <ul className="nav-lang-menu">
              {languages.map(({ code, path, name }) => (
                <li key={code}>
                  <a href={code === 'en' ? '#top' : links.home + path} hrefLang={code} lang={code} aria-current={code === 'en' ? 'true' : undefined}>
                    {name}
                    {code === 'en' && <Check size={14} strokeWidth={1.5} aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <a className="nav-link" href={links.docs}>Docs</a>
          <a className="nav-link" href={links.web}>Web app</a>
          <a className="nav-link" href={links.download}>Download</a>
          <a className="nav-stars" href={links.github} target="_blank" rel="noopener noreferrer" aria-label="Star T3 Code on GitHub, 108k+ stars">
            <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            <span><strong>108k+</strong> GitHub stars</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
