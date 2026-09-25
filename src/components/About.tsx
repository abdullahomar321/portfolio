import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { value: '3+', label: 'Projects shipped' },
  { value: '1.5', label: 'Years in Mobile development' },
  { value: '3', label: 'Technologies growing' },
]

export default function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="about"
      aria-label="About Me"
      style={{ padding: '120px 24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      <div
        ref={ref}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '80px',
          alignItems: 'start',
        }}
      >
        {/* Left: heading */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(-24px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: '18px',
            }}
          >
            About
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--text-primary)',
              marginBottom: '24px',
            }}
          >
            I build complete software products, not just interfaces.
          </h2>

          {/* Stat row */}
          <div style={{ display: 'flex', gap: '32px', marginTop: '40px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}>
            {stats.map(s => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '28px',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 450 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: bio */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(24px)',
            transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--text-secondary)', fontWeight: 400 }}>
              I'm a Computer Science student and software engineer focused on building complete, working products from idea to deployed application. My strongest area is Flutter and mobile development — I enjoy the craft of building interfaces that feel good to use, not just ones that look good on a design board.
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--text-secondary)', fontWeight: 400 }}>
              Over the past few years I've expanded into backend and full-stack engineering with Laravel, FastAPI, and PostgreSQL. I find the most satisfaction in connecting the moving parts — authentication, APIs, data persistence, deployment — so a product works end-to-end.
            </p>
            <p style={{ fontSize: '15px', lineHeight: 1.8, color: 'var(--text-secondary)', fontWeight: 400 }}>
              Right now I'm deepening my backend knowledge, exploring AI integrations, and looking for an engineering role where I can contribute real work on real products.
            </p>
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '28px' }}>
            {['Flutter / Dart', 'Laravel / PHP', 'FastAPI / Python', 'PostgreSQL', 'Firebase', 'Docker'].map(tag => (
              <span
                key={tag}
                style={{
                  display: 'inline-block',
                  padding: '5px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: '4px',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontWeight: 450,
                  letterSpacing: '0.01em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
