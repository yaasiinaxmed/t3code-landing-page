'use client'

import Image from 'next/image'
import { Fragment, useEffect, useRef, type CSSProperties } from 'react'
import { ArrowUp, Mic, Monitor, Plus, Smartphone } from 'lucide-react'
import { harnessIcon } from './content'

type Step = { col: number; from: number; icon?: string; who: string; text: string }
type Stop = { row: 1 | 2 | 3; done?: boolean; steps: Step[] }

const machines = ['Your phone', 'Linux box', 'Mac mini']

/**
 * The stops in reading order. `row` is the computer, `col` is the place in time, and `from` is when
 * a step arrives in the scroll on desktop. Narrow screens show each stop as a box instead.
 */
const stops: Stop[] = [
  { row: 1, steps: [] },
  {
    row: 2,
    steps: [
      { col: 2, from: 0.3, icon: harnessIcon('claude'), who: 'Opus', text: 'Asks Astra for a review' },
      { col: 4, from: 0.42, icon: harnessIcon('codex'), who: 'Astra', text: 'Finds a hole in the plan' },
      { col: 6, from: 0.54, icon: harnessIcon('claude'), who: 'Opus', text: 'Fixes it, then sends it to Neon' },
    ],
  },
  { row: 3, steps: [{ col: 7, from: 0.66, icon: harnessIcon('antigravity'), who: 'Neon', text: 'Builds it' }] },
  { row: 1, done: true, steps: [{ col: 8, from: 0.84, who: 'Done', text: "It's built and ready to try." }] },
]

const wires = [
  { id: 'a', from: 0.25, to: 0.31 },
  { id: 'b', from: 0.38, to: 0.44 },
  { id: 'c', from: 0.5, to: 0.56 },
  { id: 'd', from: 0.62, to: 0.68 },
  { id: 'e', from: 0.74, to: 0.86 },
]

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Sets `--p`, from 0 to 1, on every piece of the scene. The styles turn it into movement. */
function followScroll(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('.stage')!
  const timed = [...section.querySelectorAll<HTMLElement>('[data-from]')]
  const stacked = [...section.querySelectorAll<HTMLElement>('.link, .panel, li')]
  // The same conditions as in landing.css.
  const pins = matchMedia('(min-width: 1081px) and (min-height: 700px)')
  const stacks = matchMedia('(max-width: 1080px)')
  const setProgress = (el: HTMLElement, progress: number) => el.style.setProperty('--p', progress.toFixed(4))

  function draw() {
    if (stacks.matches) {
      // The work reaches a piece when it crosses a line three quarters of the way down the screen.
      const line = innerHeight * 0.74
      const tops = stacked.map((el) => el.getBoundingClientRect().top)
      for (const [index, el] of stacked.entries()) {
        setProgress(el, clamp((line - tops[index]) / (el.matches('.link') ? 46 : 70)))
      }
      return
    }

    let scrolled = 1
    if (pins.matches) {
      const padding = parseFloat(getComputedStyle(section).paddingTop)
      const { top, height } = section.getBoundingClientRect()
      const heldAt = parseFloat(getComputedStyle(stage).top)
      scrolled = clamp((heldAt - top - padding) / (height - padding - stage.offsetHeight))
    }
    for (const el of timed) {
      const from = Number(el.dataset.from)
      const progress = clamp((scrolled - from) / (Number(el.dataset.to) - from))
      setProgress(el, 1 - (1 - progress) ** 3)
    }
    section.style.setProperty('--scrolled', scrolled.toFixed(4))
  }

  let frame = 0
  const queue = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0
      draw()
    })
  }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
  draw()

  return () => {
    cancelAnimationFrame(frame)
    removeEventListener('scroll', queue)
    removeEventListener('resize', queue)
  }
}

function PromptBox() {
  return (
    <div className="prompt-box">
      <p>
        I like your proposal. Have{' '}
        <span className="chip"><Image src={harnessIcon('codex')} alt="" width={24} height={24} />Astra</span> review it and{' '}
        <span className="chip"><Image src={harnessIcon('antigravity')} alt="" width={24} height={24} />Neon</span> build it on{' '}
        <span className="chip"><Monitor strokeWidth={1.8} aria-hidden="true" />Mac mini</span>
      </p>
      <div className="bar" aria-hidden="true">
        <Plus strokeWidth={1.8} />
        <span className="model"><Image src={harnessIcon('claude')} alt="" width={20} height={20} />Opus 5.6</span>
        <Mic strokeWidth={1.8} />
        <span className="send"><ArrowUp strokeWidth={1.8} /></span>
      </div>
    </div>
  )
}

export function Relay() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return followScroll(section.current!)
  }, [])

  return (
    <section className="relay" ref={section} aria-labelledby="relay-title">
      <div className="stage" data-holds>
        <h2 id="relay-title"><span>Use all your agents and</span> <span>all your computers together</span></h2>
        <div className="lanes">
          {machines.map((machine, index) => (
            <div className="lane" style={{ gridRow: index + 1 }} aria-hidden="true" key={machine}><span>{machine}</span></div>
          ))}
          <div className="wires" aria-hidden="true">
            {wires.map(({ id, from, to }) => <i className={id} data-from={from} data-to={to} key={id} />)}
          </div>
          {stops.map(({ row, done, steps }, index) => {
            const Device = row === 1 ? Smartphone : Monitor
            return (
              <Fragment key={index}>
                {index > 0 && <i className="link" aria-hidden="true" />}
                <div className={['stop', steps.length > 0 && 'panel', done && 'done'].filter(Boolean).join(' ')}>
                  <div className="name"><Device size={21} strokeWidth={1.8} aria-hidden="true" />{machines[row - 1]}</div>
                  {steps.length === 0 ? (
                    <div className="box" data-from="0" data-to="0.22"><PromptBox /></div>
                  ) : (
                    <ol>
                      {steps.map(({ col, from, icon, who, text }) => (
                        <li data-from={from} data-to={from + 0.09} style={{ gridRow: row, gridColumn: `${col + 1} / span 2` } as CSSProperties} key={col}>
                          {icon && <span className="step-tile"><Image src={icon} alt="" width={26} height={26} /></span>}
                          <div><b>{who}</b><p>{text}</p></div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
