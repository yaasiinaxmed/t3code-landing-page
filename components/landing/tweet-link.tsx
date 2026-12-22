import Image from 'next/image'
import { tweets, type Handle } from './content'

export function TweetLink({ handle }: { handle: Handle }) {
  const { name, role, text, href } = tweets[handle]
  // A dash stays on the line before it, and words like "vibe-code" stay in one piece.
  const parts = text.replaceAll(' - ', '\u00a0- ').split(/(\S*\w-\w\S*)/)

  return (
    <a className="tweet" href={href} target="_blank" rel="noopener noreferrer">
      <p>{parts.map((part, index) => (index % 2 === 1 ? <span className="whole" key={index}>{part}</span> : part))}</p>
      <span className="tweet-by">
        <Image src={`/t3/${handle}.webp`} alt="" width={34} height={34} />
        <span><b>{name}</b><span className="tweet-role">{role}</span></span>
      </span>
    </a>
  )
}
