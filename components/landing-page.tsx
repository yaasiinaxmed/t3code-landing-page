import { ArrowRight, Check, ChevronDown, CirclePlay, Home, Layers3, LockKeyhole, Search, Sparkles, Zap } from 'lucide-react'

const features = [
  {
    icon: Layers3,
    title: 'Everything in one place',
    description: 'Bring your notes, tasks, and projects together in a workspace that feels effortless.',
  },
  {
    icon: Zap,
    title: 'Less busywork',
    description: 'Simple automations take care of the little things, so you can focus on the work that matters.',
  },
  {
    icon: LockKeyhole,
    title: 'Your work stays yours',
    description: 'Private by default, secure by design, and always easy to take with you.',
  },
]

function BrandMark() {
  return (
    <a href="#top" className="brand" aria-label="Simple home">
      <span className="brand-mark" aria-hidden="true">s</span>
      <span>simple</span>
    </a>
  )
}

function WorkspacePreview() {
  return (
    <section className="workspace" aria-label="Preview of the Simple workspace">
      <div className="workspace-sidebar">
        <div className="workspace-logo"><span className="brand-mark small" aria-hidden="true">s</span><span>simple</span></div>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <div className="workspace-nav active"><span className="nav-dot" />Overview</div>
        <div className="workspace-nav"><span className="nav-dot" />My projects</div>
        <div className="workspace-nav"><span className="nav-dot" />My tasks</div>
        <div className="workspace-nav"><span className="nav-dot" />Notes</div>
        <div className="sidebar-bottom"><div className="avatar">A</div><div><b>Alex Morgan</b><small>Personal space</small></div><ChevronDown size={14} aria-hidden="true" /></div>
      </div>
      <div className="workspace-main">
        <div className="workspace-top"><span>Monday, October 21</span><div className="top-avatar">A</div></div>
        <div className="greeting"><span>Good morning, Alex</span><Sparkles size={15} aria-hidden="true" /></div>
        <p className="workspace-subtitle">A little progress goes a long way.</p>
        <div className="overview-row"><div><strong>Today</strong><span>3 things to focus on</span></div><button type="button" className="add-task"><span aria-hidden="true">+</span> Add a task</button></div>
        <div className="task-list">
          <div className="task-item"><span className="task-check"><Check size={13} aria-hidden="true" /></span><div><b>Plan the week ahead</b><small>Personal · Today</small></div><span className="task-tag">Planning</span></div>
          <div className="task-item"><span className="task-check" /><div><b>Send the project update</b><small>Website refresh · Today</small></div><span className="task-tag">Work</span></div>
          <div className="task-item"><span className="task-check" /><div><b>Take a proper lunch break</b><small>Personal · 12:30 pm</small></div><span className="task-tag">Life</span></div>
        </div>
        <div className="workspace-foot"><span><Sparkles size={14} aria-hidden="true" /> You’re right on track.</span><span>See all tasks <ArrowRight size={13} aria-hidden="true" /></span></div>
      </div>
    </section>
  )
}

function SideNavigation() {
  return (
    <aside className="side-navigation" aria-label="Site navigation">
      <BrandMark />
      <nav className="side-links">
        <a className="side-link active" href="#top" aria-label="Home"><Home size={21} strokeWidth={2.2} /><span>Home</span></a>
        <a className="side-link" href="#features" aria-label="Why Simple"><Search size={21} /><span>Why Simple</span></a>
        <a className="side-link" href="#how-it-works" aria-label="How it works"><CirclePlay size={21} /><span>How it works</span></a>
      </nav>
      <a className="button nav-cta" href="#get-started">Get started</a>
      <div className="side-profile"><div className="avatar">S</div><div><b>Simple</b><small>Space for what matters</small></div></div>
    </aside>
  )
}

export function LandingPage() {
  return (
    <main className="landing-shell" id="top">
      <SideNavigation />
      <div className="feed-column">
        <header className="feed-header">
          <span>Simple</span>
          <a className="header-sign-in" href="#footer">Sign in</a>
        </header>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> A calmer way to get things done</div>
            <h1 id="hero-title">Make room for<br /><span>what matters.</span></h1>
            <p className="hero-description">Your work, your plans, your thoughts — all together in one refreshingly simple place. Less juggling. More doing.</p>
            <div className="hero-actions"><a className="button" href="#get-started">Try Simple for free <ArrowRight size={18} aria-hidden="true" /></a><a className="watch-link" href="#how-it-works"><CirclePlay size={20} aria-hidden="true" /> See how it works</a></div>
            <div className="hero-note"><span className="check-badge"><Check size={12} aria-hidden="true" /></span> Free to start <span className="note-divider">·</span> No credit card required</div>
          </div>
          <div className="hero-visual"><WorkspacePreview /></div>
          <div className="hero-bottom"><span>MADE FOR YOUR EVERYDAY</span><span>Less noise. More clarity.</span></div>
        </section>

        <section className="features-section" id="features" aria-labelledby="features-title">
          <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> A little more breathing room</div><h2 id="features-title">Simple feels different.</h2><p>All the useful things you need. None of the extra noise you don’t.</p></div>
          <div className="feature-list">{features.map(({ icon: Icon, title, description }) => <article className="feature" key={title}><span className="feature-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><div className="feature-copy"><h3>{title}</h3><p>{description}</p><a href="#get-started">Explore <ArrowRight size={14} aria-hidden="true" /></a></div></article>)}</div>
        </section>

        <section className="closing-section" id="how-it-works">
          <div className="closing-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A fresh start, whenever you need it</div><h2>Good things happen when it gets <span>simple.</span></h2><p>Start with a little more clarity today.</p></div><a className="button" id="get-started" href="mailto:hello@simple.example">Get started for free <ArrowRight size={18} aria-hidden="true" /></a>
        </section>
        <footer className="site-footer" id="footer"><BrandMark /><span>© 2025 Simple. Make space for what matters.</span><a href="#top">Back to top ↑</a></footer>
      </div>
      <aside className="right-rail" aria-label="About Simple">
        <section className="rail-panel"><h2>A little less noise.</h2><p>One calm space for everything you want to move forward.</p><a href="#features">Explore what&apos;s inside <ArrowRight size={14} aria-hidden="true" /></a></section>
        <section className="rail-panel rail-note"><div className="eyebrow"><span className="eyebrow-dot" /> SIMPLE BY DESIGN</div><p>Your work stays yours. Private by default, secure by design, and always easy to take with you.</p></section>
        <div className="rail-footer"><a href="#footer">About</a><a href="#footer">Privacy</a><span>© 2025 Simple</span></div>
      </aside>
    </main>
  )
}
