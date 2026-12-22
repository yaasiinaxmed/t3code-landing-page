'use client'

import { useSyncExternalStore, type ComponentType, type SVGProps } from 'react'
import { links } from './content'
import { AppleIcon, GithubIcon, LinuxIcon, PlayStoreIcon, WindowsIcon } from './icons'

type Platform = 'mac' | 'win' | 'linux' | 'ios' | 'android'

const platforms: Record<Platform, { label: string; href: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }> = {
  mac: { label: 'macOS', href: links.download, Icon: AppleIcon },
  win: { label: 'Windows', href: links.download, Icon: WindowsIcon },
  linux: { label: 'Linux', href: links.download, Icon: LinuxIcon },
  ios: { label: 'iOS', href: links.ios, Icon: AppleIcon },
  android: { label: 'Android', href: links.android, Icon: PlayStoreIcon },
}

function detectPlatform(): Platform {
  const agent = navigator.userAgent
  // Mobile checks come first: Android user agents contain "Linux" and iOS ones contain "Mac OS X".
  if (/Android/i.test(agent)) return 'android'
  if (/iPhone|iPad|iPod/i.test(agent)) return 'ios'
  if (/Win/i.test(agent)) return 'win'
  // iPadOS sends a Mac user agent; only the touch screen tells it apart from a Mac.
  if (/Mac/i.test(agent)) return navigator.maxTouchPoints > 1 ? 'ios' : 'mac'
  return /Linux/i.test(agent) ? 'linux' : 'mac'
}

const never = () => () => {}

export function DownloadButtons({ withSource = false }: { withSource?: boolean }) {
  const platform = useSyncExternalStore<Platform>(never, detectPlatform, () => 'mac')
  const { label, href, Icon } = platforms[platform]

  return (
    <div className="dl">
      <a className="dl-btn dl-btn--main" href={href}><Icon />Download for {label}</a>
      {/* On a phone the main button is already that phone's store, so offer the desktop app instead. */}
      {platform !== 'ios' && <a className="dl-btn" href={links.ios} target="_blank" rel="noopener noreferrer" aria-label="iOS app"><AppleIcon />iOS</a>}
      {platform !== 'android' && <a className="dl-btn" href={links.android} target="_blank" rel="noopener noreferrer" aria-label="Android app"><PlayStoreIcon />Android</a>}
      {(platform === 'ios' || platform === 'android') && <a className="dl-btn" href={links.download}>Desktop</a>}
      {withSource && <a className="dl-btn dl-btn--source" href={links.github} target="_blank" rel="noopener noreferrer"><GithubIcon />Steal our code</a>}
    </div>
  )
}
