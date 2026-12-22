export const links = {
  home: 'https://t3.codes/',
  docs: 'https://t3.codes/docs',
  web: 'https://app.t3.codes/',
  download: 'https://t3.codes/download',
  github: 'https://github.com/pingdotgg/t3code',
  discord: 'https://discord.gg/jn4EGJjrvv',
  ios: 'https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824',
  android: 'https://play.google.com/store/apps/details?id=com.t3tools.t3code',
  terms: 'https://t3.codes/terms-of-service',
  privacy: 'https://t3.codes/privacy-policy',
  security: 'https://t3.codes/security-policy',
  macStories: 'https://www.macstories.net/stories/macstories-selects-2026-recognizing-the-best-apps-of-the-year/',
} as const

export const languages = [
  { code: 'en', path: '', name: 'English' },
  { code: 'es', path: 'es', name: 'Español' },
  { code: 'zh-Hans', path: 'zh', name: '简体中文' },
  { code: 'pt-BR', path: 'pt-br', name: 'Português (Brasil)' },
  { code: 'fr', path: 'fr', name: 'Français' },
  { code: 'de', path: 'de', name: 'Deutsch' },
  { code: 'ja', path: 'ja', name: '日本語' },
  { code: 'ko', path: 'ko', name: '한국어' },
  { code: 'pl', path: 'pl', name: 'Polski' },
  { code: 'ru', path: 'ru', name: 'Русский' },
  { code: 'sv', path: 'sv', name: 'Svenska' },
] as const

/** Shown everywhere in this order. */
export const harnesses = [
  { id: 'claude', name: 'Claude Code', login: 'claude auth login', icon: '/t3/claude.svg' },
  { id: 'codex', name: 'Codex CLI', login: 'codex login', icon: '/t3/codex.svg' },
  { id: 'opencode', name: 'OpenCode', login: 'opencode auth login', icon: '/t3/opencode.svg' },
  { id: 'grok', name: 'Grok Build', login: 'Browser sign-in', icon: '/t3/grok.svg' },
  { id: 'muse', name: 'Muse Code', login: 'muse login', icon: '/t3/muse.svg' },
  { id: 'antigravity', name: 'Antigravity', login: 'Google sign-in', icon: '/t3/antigravity.webp' },
] as const

export type HarnessId = (typeof harnesses)[number]['id']

export const harnessIcon = (id: HarnessId) => harnesses.find((harness) => harness.id === id)!.icon

export const phoneScreens = {
  threads: { image: '/t3/phone-threads.webp', caption: 'Every agent, every machine, one inbox.' },
  thread: { image: '/t3/phone-thread.webp', caption: 'Talk to the agent, not the laptop.' },
  review: { image: '/t3/phone-review.webp', caption: 'Read every line before it ships.' },
  terminal: { image: '/t3/phone-terminal.webp', caption: 'A real terminal, in your pocket.' },
} as const

export type Tweet = { name: string; role: string; text: string; href: string }

/** Keyed by handle, which is also the file name of the avatar. */
export const tweets = {
  mvanhorn: { name: 'Matt Van Horn', role: 'Co-founder of Lyft and June', text: "The mobile app is what pushed me over the edge. I've never been this productive on mobile before.", href: 'https://x.com/mvanhorn/status/2122862147554447803' },
  greenzeta: { name: 'Matthew Wilber', role: 'Software engineer, S&P Global', text: '...I pushed three commits along while mowing the lawn. Incredible.', href: 'https://x.com/greenzeta/status/2114006506140020864' },
  kneath: { name: 'Kyle Aster', role: 'Helped design GitHub pull requests', text: '...fixing bugs in my iPad app, on my iPad... All without leaving the hot tub.', href: 'https://x.com/kneath/status/2130732816958943554' },
  QuinnyPig: { name: 'Corey Quinn', role: 'Chief Cloud Economist, Duckbill', text: '...I don’t have a horse in this race, so believe me when I say T3 code is freaking transformational.', href: 'https://x.com/QuinnyPig/status/2089581739887014376' },
  DavidKPiano: { name: 'David Khourshid', role: 'Creator of XState', text: "It's like Claude Code if they didn't vibe-code the entire thing", href: 'https://x.com/DavidKPiano/status/2054682983504719930' },
  enesakar: { name: 'Enes Akar', role: 'Co-founder of Upstash', text: '...a bunch of open source devs build a better product than trillion-dollar giants.', href: 'https://x.com/enesakar/status/2133079607293477329' },
  shadcn: { name: 'shadcn', role: 'Creator of shadcn/ui', text: 'A voice-to-text dictation app... is really just T3 code + one prompt. Insane.', href: 'https://x.com/shadcn/status/2114972098515096036' },
  MatthewBerman: { name: 'Matthew Berman', role: 'AI YouTuber, founder of Forward Future', text: 'UI/UX rankings:\nT3\u00a0……………\u00a0>\u00a0Codex >\u00a0AGY >\u00a0Claude', href: 'https://x.com/MatthewBerman/status/2133817355407138832' },
  tannerlinsley: { name: 'Tanner Linsley', role: 'Creator of TanStack', text: "Sheesh. @t3dotcodes is so good... this time I'm staying for good.", href: 'https://x.com/tannerlinsley/status/2131876105217097745' },
  dhh: { name: 'DHH', role: 'Creator of Ruby on Rails', text: "Omarchy is going to ship with an installer for T3 Code because it's a cool project...", href: 'https://x.com/dhh/status/2090332565966123041' },
  NicolasZu: { name: 'Nicolas Zullo', role: 'Makes games with AI', text: 'T3 Code to use all your subs in one place: Anthropic, OpenAI and Gemini', href: 'https://x.com/NicolasZu/status/2124433220007579860' },
  ChristianSelig: { name: 'Christian Selig', role: 'Creator of Apollo for Reddit', text: 'Been using T3 Code more and really liking it... Would recommend 👍', href: 'https://x.com/ChristianSelig/status/2129979997905395751' },
  _winter_wonders: { name: 'winter', role: 'Security researcher', text: 'Heartbreaking: AI-hater has to admit T3 Code is really good.', href: 'https://x.com/_winter_wonders/status/2052350198764970434' },
  MichaelArnaldi: { name: 'Michael Arnaldi', role: 'BDFL of Effect', text: "Since I've started using T3 Code I no longer care which harness is used", href: 'https://x.com/MichaelArnaldi/status/2110290227021365720' },
  milos_gis: { name: 'That map guy', role: 'Teaches geospatial skills', text: "...I found my new IDE and I'm not going back to memory eaters.", href: 'https://x.com/milos_gis/status/2085668795109056980' },
  jarrodwatts: { name: 'Jarrod Watts', role: 'Lead AI Engineer, Monad', text: "I spent months of my life and thousands of dollars looking for the best AI coding setup. I've finally found it - T3 Code.", href: 'https://x.com/jarrodwatts/status/2119275098997657658' },
  EvanOtero: { name: 'Evan Otero', role: 'Google DeepMind', text: '...Pls use antigravity and neon in T3 Code it’s great:)', href: 'https://x.com/EvanOtero/status/2129135628130631683' },
  nutlope: { name: 'Hassan', role: 'Director of DevEx, Together AI', text: "...I've been using T3 Code quite a lot as my main orchestrator... @theo & team killed it!", href: 'https://x.com/nutlope/status/2132527865740873807' },
  daniel_mac8: { name: 'Dan McAteer', role: 'Columnist, Latent Space', text: 'I installed @t3dotcodes on Friday and it’s actually great? WTF? I’m sorry @theo, I was not familiar with your game.', href: 'https://x.com/daniel_mac8/status/2124500273506705442' },
  bigboxSWE: { name: 'bigboxSWE', role: 'Dev YouTuber', text: "...I genuinely don't know how I got any work done before T3 code.", href: 'https://x.com/bigboxSWE/status/2135217191490662817' },
  VicVijayakumar: { name: 'Vic Vijayakumar', role: 'Principal engineer', text: 'I was raving about @t3dotcodes at work and this guy said “but I really dislike Theo” - which is fair - and I had to be like okay you should download the project off of github and change it and I bet Theo just hates that', href: 'https://x.com/VicVijayakumar/status/2124623470755549661' },
  ryanflorence: { name: 'Ryan Florence', role: 'Co-creator of React Router and Remix', text: "And my coding harness, R3, is complete, and it's glorious. Thanks for open sourcing it @theo", href: 'https://x.com/ryanflorence/status/2129248790091870421' },
} as const satisfies Record<string, Tweet>

export type Handle = keyof typeof tweets

/** Each column is its own stack, so the loud quotes land at different heights. */
export const wall: ReadonlyArray<ReadonlyArray<{ handle: Handle; size: 's' | 'm' | 'l' }>> = [
  [
    { handle: 'QuinnyPig', size: 'm' },
    { handle: 'DavidKPiano', size: 'l' },
    { handle: 'enesakar', size: 's' },
    { handle: 'shadcn', size: 'm' },
  ],
  [
    { handle: 'MatthewBerman', size: 'l' },
    { handle: 'tannerlinsley', size: 'm' },
    { handle: 'dhh', size: 's' },
    { handle: 'NicolasZu', size: 'm' },
  ],
  [
    { handle: 'ChristianSelig', size: 'm' },
    { handle: '_winter_wonders', size: 'l' },
    { handle: 'MichaelArnaldi', size: 'm' },
    { handle: 'milos_gis', size: 's' },
  ],
  [
    { handle: 'jarrodwatts', size: 'm' },
    { handle: 'EvanOtero', size: 'm' },
    { handle: 'nutlope', size: 's' },
    { handle: 'daniel_mac8', size: 'm' },
    { handle: 'bigboxSWE', size: 's' },
  ],
]
