<div align="center">

<img src="public/t3/icon.webp" alt="T3 Code icon" width="88" />

# T3 Code Landing Page Clone

A fan-made clone of the new [t3.codes](https://t3.codes) design, animations included.<br />
Built just for fun, and to test **Claude Opus 5.6**.

![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

<a href="docs/demo.mp4"><img src="docs/demo.gif" alt="Demo: logos are dragged around the hero, fall down the page on scroll, and pile up above the footer" width="800" /></a>

[Watch the demo in higher quality](docs/demo.mp4)

</div>

> [!NOTE]
> This is an unofficial fan project. It is not affiliated with or endorsed by T3 Tools Inc.
> Looking for the real thing? Visit [t3.codes](https://t3.codes) or [pingdotgg/t3code](https://github.com/pingdotgg/t3code).

## About

I wanted to see how closely Claude Opus 5.6 could recreate a polished, animation-heavy landing page. I gave it a screen recording of t3.codes, and it used the video and the site's open-source code to rebuild the page in Next.js and React.

It was also a test for [SkillLens](https://skilllens.yasinahmed.xyz), a browser extension I made. SkillLens captures a website's colors, typography and layout, and turns them into a design skill (`SKILL.md`) that AI coding agents can follow. I used it to generate a skill from the T3 Code design for this project.

## Highlights

- **Logos with real physics.** They float in the hero, fall when you scroll, and bounce off the letters. Drag them, throw them, or scroll back up to send them home.
- **Scroll-driven story.** The "Use all your agents" section holds still while its cards drop in and connect one by one.
- **Responsive.** Separate layouts for phones, tablets, laptops and large screens.
- **Smart download button.** It offers the right download for macOS, Windows, iOS or Android.
- **Reduced motion.** Visitors who prefer less motion get a still version of the page.

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/yaasiinaxmed/t3code-landing-page.git
cd t3code-landing-page
npx pnpm@12.3.4 install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Serves the production build |

## Project structure

```text
app/
  landing.css            Page styles and animations
  globals.css            Colors, fonts and base styles
components/
  landing-page.tsx       Puts the sections in order
  landing/               One file per section, plus text and links in content.ts
lib/
  logo-physics.ts        The falling logos
public/t3/               Logos, screenshots and avatars
docs/                    The demo video
```

## Built with

[Next.js](https://nextjs.org) · [React](https://react.dev) · [Tailwind CSS](https://tailwindcss.com) · [Matter.js](https://brm.io/matter-js/) · [Lucide](https://lucide.dev)

## Credits and license

The design, styles, animations and images come from the T3 Code marketing site by [T3 Tools Inc.](https://github.com/pingdotgg/t3code), used under the MIT License. The full notice is in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

T3 Code and the other product names and logos belong to their owners. The quotes belong to the people who wrote them, and they are about the real T3 Code, not this clone.
