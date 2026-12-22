import Image from 'next/image'
import { phoneScreens } from './content'
import { Phone } from './phone'
import { TweetLink } from './tweet-link'

const screens = ['threads', 'thread', 'review', 'terminal'] as const
const quotes = ['mvanhorn', 'greenzeta', 'kneath'] as const

export function Phones() {
  return (
    <section className="phones" aria-labelledby="phones-title">
      <h2 id="phones-title"><span>Our mobile app wins awards,</span> <span>theirs are still loading</span></h2>
      <div className="phones-row" role="region" aria-labelledby="phones-title" tabIndex={0}>
        {screens.map((screen) => (
          <figure className="tilt" key={screen}>
            <figcaption>{phoneScreens[screen].caption}</figcaption>
            <Phone screen={screen} alt="" />
          </figure>
        ))}
        <div className="live tilt">
          <Image src="/t3/live-activity.webp" alt="Lock Screen Live Activity: 3 active agents, 2 need attention" width={1064} height={336} />
        </div>
      </div>
      <div className="phones-quotes">
        {quotes.map((handle) => <div className="tilt" key={handle}><TweetLink handle={handle} /></div>)}
      </div>
    </section>
  )
}
