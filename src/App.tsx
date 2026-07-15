import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'

const c = {
  paper: 'var(--paper)',
  ink: 'var(--ink)',
  graphite: 'var(--graphite)',
  clay: 'var(--clay)',
  line: 'var(--line)',
}

const f = {
  display: 'var(--font-display)',
  body: 'var(--font-body)',
  mono: 'var(--font-mono)',
}

/* ─── primitives ─────────────────────────────────── */

function Mono({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <span
      style={{
        fontFamily: f.mono,
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        fontSize: 11,
        fontWeight: 500,
        color: c.graphite,
        ...style,
      }}
    >
      {children}
    </span>
  )
}

function Container({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 32px',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

const btnStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  fontFamily: f.mono,
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.14em',
  fontWeight: 500,
  color: c.paper,
  background: c.ink,
  padding: '12px 18px',
  borderRadius: 2,
}

/* ─── nav ─────────────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(246,244,239,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? `1px solid ${c.line}` : '1px solid transparent',
        transition: 'background 200ms ease, border-color 200ms ease',
      }}
    >
      <Container
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 32px',
        }}
      >
        <a href="#top">
          <Mono style={{ color: c.ink, fontSize: 12 }}>Bakes Media</Mono>
        </a>
        <div className="nav-links" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {[
            { label: 'Agency', href: '/agency.html' },
            { label: 'Talent', href: '/talent.html' },
            { label: 'Brands', href: '/brands.html' },
          ].map((l) => (
            <a key={l.href} href={l.href}>
              <Mono style={{ color: c.graphite }}>{l.label}</Mono>
            </a>
          ))}
          <a href="/agency.html#apply" className="nav-cta" style={{ ...btnStyle, padding: '10px 16px' }}>
            Book a call
            <span style={{ color: c.clay }}>→</span>
          </a>
        </div>
      </Container>
    </nav>
  )
}

/* ─── hero + routing ─────────────────────────────────── */

const paths = [
  {
    q: 'I run a business and want YouTube to drive revenue',
    label: 'Agency',
    href: '/agency.html',
  },
  {
    q: 'I’m a creator ready to become a real business',
    label: 'Talent',
    href: '/talent.html',
  },
  {
    q: 'I’m a brand looking to run creator campaigns',
    label: 'Brands',
    href: '/brands.html',
  },
]

function Hero() {
  return (
    <section
      id="top"
      style={{
        minHeight: 'calc(100vh - 140px)',
        display: 'flex',
        alignItems: 'center',
        padding: '150px 0 96px',
        textAlign: 'center',
      }}
    >
      <Container style={{ width: '100%' }}>
        <Mono>Bakes Media · Since 2016</Mono>
        <h1
          style={{
            fontFamily: f.display,
            fontSize: 'clamp(40px, 6.4vw, 88px)',
            fontWeight: 500,
            letterSpacing: '-0.028em',
            lineHeight: 1.02,
            margin: '20px auto 0',
            color: c.ink,
            maxWidth: 1100,
          }}
        >
          The company{' '}
          <span style={{ color: c.clay }}>connecting</span> influence and business.
        </h1>

        <div style={{ margin: '64px auto 0', maxWidth: 1000 }}>
          <Mono>What can we help you with?</Mono>
          <div
            className="path-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 32,
              marginTop: 24,
            }}
          >
            {paths.map((p) => (
              <div
                key={p.href}
                style={{
                  padding: '28px 16px 0',
                  borderTop: `1px solid ${c.line}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: f.display,
                    fontSize: 18,
                    fontWeight: 500,
                    letterSpacing: '-0.01em',
                    color: c.ink,
                    lineHeight: 1.35,
                    maxWidth: 260,
                  }}
                >
                  {p.q}
                </div>
                <div style={{ flex: 1 }} />
                <a href={p.href} style={{ ...btnStyle, marginTop: 16 }}>
                  {p.label} <span style={{ color: c.clay }}>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ─── footer ─────────────────────────────────── */

function Footer() {
  return (
    <footer
      style={{
        padding: '48px 0 64px',
        borderTop: `1px solid ${c.line}`,
        textAlign: 'center',
      }}
    >
      <Container
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <Mono style={{ color: c.ink }}>Bakes Media</Mono>
        <Mono>© 2026 · The company connecting influence and business</Mono>
      </Container>
    </footer>
  )
}

/* ─── responsive style ─────────────────────────────────── */

function ResponsiveStyles() {
  return (
    <style>{`
      @media (max-width: 900px) {
        .nav-links a:not(.nav-cta) { display: none; }
        .path-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
      }
    `}</style>
  )
}

/* ─── app ─────────────────────────────────── */

export default function App() {
  return (
    <div style={{ background: c.paper, color: c.ink, fontFamily: f.body }}>
      <ResponsiveStyles />
      <Nav />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  )
}
