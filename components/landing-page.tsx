import { ArrowRight, Check, ChevronDown, CirclePlay, Layers3, LockKeyhole, Sparkles, Zap } from 'lucide-react'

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

function Header() {
  return (
    <header className="site-header">
      <BrandMark />
      <nav className="header-links" aria-label="Main navigation">
        <a href="#features">Why Simple</a>
        <a href="#how-it-works">How it works</a>
      </nav>
      <div className="header-actions">
        <a className="header-sign-in" href="#footer">Sign in</a>
        <a className="button button-small" href="#get-started">Get started <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
  )
}

export function LandingPage() {
  return (
    <main className="landing-page" id="top">
      <div className="hero-wrap">
        <div className="hero-inner">
          <Header />
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-content">
              <a className="announcement" href="#features"><span className="announcement-dot" />A calmer way to get things done <ArrowRight size={14} aria-hidden="true" /></a>
              <h1 id="hero-title">Make room for<br /><span>what matters.</span></h1>
              <p className="hero-description">Your work, your plans, your thoughts — all together in one refreshingly simple place. Less juggling. More doing.</p>
              <div className="hero-actions"><a className="button button-large" href="#get-started">Try Simple for free <ArrowRight size={18} aria-hidden="true" /></a><a className="watch-link" href="#how-it-works"><CirclePlay size={20} aria-hidden="true" /> See how it works</a></div>
              <div className="hero-note"><span className="check-badge"><Check size={12} aria-hidden="true" /></span> Free to start <span className="note-divider">·</span> No credit card required</div>
            </div>
            <div className="hero-visual"><WorkspacePreview /></div>
          </section>
          <div className="hero-footnote"><span>MADE FOR YOUR EVERYDAY</span><span>Less noise. More clarity.</span></div>
        </div>
      </div>

      <section className="features-section" id="features" aria-labelledby="features-title">
        <div className="section-inner">
          <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> A little more breathing room</div><h2 id="features-title">Simple feels different.</h2><p>All the useful things you need. None of the extra noise you don’t.</p></div>
          <div className="feature-list">{features.map(({ icon: Icon, title, description }) => <article className="feature" key={title}><span className="feature-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span><div className="feature-copy"><h3>{title}</h3><p>{description}</p><a href="#get-started">Explore <ArrowRight size={14} aria-hidden="true" /></a></div></article>)}</div>
        </div>
      </section>

      <section className="closing-section" id="how-it-works">
        <div className="closing-inner"><div className="closing-copy"><div className="eyebrow"><span className="eyebrow-dot" /> A fresh start, whenever you need it</div><h2>Good things happen when it gets <span>simple.</span></h2><p>Start with a little more clarity today.</p></div><a className="button button-large" id="get-started" href="mailto:hello@simple.example">Get started for free <ArrowRight size={18} aria-hidden="true" /></a></div>
      </section>
      <footer className="site-footer" id="footer"><div className="footer-inner"><BrandMark /><span>© 2025 Simple. Make space for what matters.</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  )
}
