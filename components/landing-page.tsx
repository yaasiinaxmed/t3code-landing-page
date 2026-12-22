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
      <span className="brand-mark" aria-hidden="true"><span /></span>
      <span>simple</span>
    </a>
  )
}

function WorkspacePreview() {
  return (
    <div className="workspace" aria-label="Preview of the Simple workspace">
      <div className="workspace-sidebar">
        <div className="workspace-logo"><span className="brand-mark small" aria-hidden="true"><span /></span><span>simple</span></div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-nav active"><span className="nav-dot orange" />Overview</div>
        <div className="workspace-nav"><span className="nav-dot blue" />My projects</div>
        <div className="workspace-nav"><span className="nav-dot gray" />My tasks</div>
        <div className="workspace-nav"><span className="nav-dot orange" />Notes</div>
        <div className="sidebar-bottom"><div className="avatar">A</div><div><b>Alex Morgan</b><small>Personal space</small></div><ChevronDown size={14} /></div>
      </div>
      <div className="workspace-main">
        <div className="workspace-top"><span>Monday, October 21</span><div className="top-avatar">A</div></div>
        <div className="greeting"><span>Good morning, Alex</span><Sparkles size={15} aria-hidden="true" /></div>
        <p className="workspace-subtitle">A little progress goes a long way.</p>
        <div className="overview-row"><div><strong>Today</strong><span>3 things to focus on</span></div><button type="button" className="add-task"><span aria-hidden="true">+</span> Add a task</button></div>
        <div className="task-list">
          <div className="task-item"><span className="task-check"><Check size={13} /></span><div><b>Plan the week ahead</b><small>Personal · Today</small></div><span className="task-tag orange-tag">Planning</span></div>
          <div className="task-item"><span className="task-check" /><div><b>Send the project update</b><small>Website refresh · Today</small></div><span className="task-tag blue-tag">Work</span></div>
          <div className="task-item"><span className="task-check" /><div><b>Take a proper lunch break</b><small>Personal · 12:30 pm</small></div><span className="task-tag gray-tag">Life</span></div>
        </div>
        <div className="workspace-foot"><span><Sparkles size={14} /> You’re right on track.</span><span>See all tasks <ArrowRight size={13} /></span></div>
      </div>
    </div>
  )
}

export function LandingPage() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#features">Why Simple</a>
            <a href="#how-it-works">How it works</a>
            <a href="#footer">About</a>
          </nav>
          <div className="header-actions"><a className="sign-in" href="#footer">Sign in</a><a className="button button-small" href="#get-started">Get started <ArrowRight size={16} /></a></div>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> A calmer way to get things done</div>
            <h1 id="hero-title">Make room for<br /><span>what matters.</span></h1>
            <p className="hero-description">Your work, your plans, your thoughts — all together in one refreshingly simple place. Less juggling. More doing.</p>
            <div className="hero-actions"><a className="button" href="#get-started">Try Simple for free <ArrowRight size={18} /></a><a className="watch-link" href="#how-it-works"><CirclePlay size={20} /> See how it works</a></div>
            <div className="hero-note"><span className="check-badge"><Check size={13} /></span> Free to start <span className="note-divider">·</span> No credit card required</div>
          </div>
          <div className="hero-visual"><WorkspacePreview /><div className="float-note"><span className="float-spark"><Sparkles size={17} aria-hidden="true" /></span><span><b>Small steps add up</b><small>You’re making great progress.</small></span></div></div>
        </div>
        <div className="hero-bottom"><span>MADE FOR YOUR EVERYDAY</span><span className="bottom-line" /><span>Less noise. More clarity.</span></div>
      </section>

      <section className="features-section" id="features" aria-labelledby="features-title">
        <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot" /> A little more breathing room</div><h2 id="features-title">Simple feels different.</h2><p>All the useful things you need. None of the extra noise you don’t.</p></div>
        <div className="feature-grid">{features.map(({ icon: Icon, title, description }) => <article className="feature" key={title}><span className="feature-icon"><Icon size={22} strokeWidth={1.8} /></span><h3>{title}</h3><p>{description}</p><a href="#get-started">Explore <ArrowRight size={14} /></a></article>)}</div>
      </section>

      <section className="closing-section" id="how-it-works">
        <div className="closing-inner"><div><div className="eyebrow"><span className="eyebrow-dot" /> A fresh start, whenever you need it</div><h2>Good things happen<br />when it gets <span>simple.</span></h2></div><a className="button" id="get-started" href="mailto:hello@simple.example">Get started for free <ArrowRight size={18} /></a></div>
      </section>
      <footer className="site-footer" id="footer"><BrandMark /><span>© 2025 Simple. Make space for what matters.</span><a href="#top">Back to top ↑</a></footer>
    </main>
  )
}
