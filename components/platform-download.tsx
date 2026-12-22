'use client'

import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'

const downloadUrl = 'https://t3.codes/download'

export function PlatformDownload() {
  const [platform, setPlatform] = useState('macOS')

  useEffect(() => {
    const agent = navigator.userAgent.toLowerCase()
    if (agent.includes('windows')) setPlatform('Windows')
    else if (agent.includes('linux')) setPlatform('Linux')
    else setPlatform('macOS')
  }, [])

  return (
    <a className="download-button" href={downloadUrl}>
      <ArrowDown size={14} aria-hidden="true" />
      <span>Download for {platform}</span>
    </a>
  )
}
