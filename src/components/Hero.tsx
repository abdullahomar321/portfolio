import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'

const handleScroll = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  const fade = (delay: number): React.CSSProperties => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(18px)',
    transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
  })

  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 24px 80px',
      }}
    >
      {/* Subtle radial gradient */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(201,168,108,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Horizontal rule top */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--border), transparent)',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative' }}>
        {/* Eyebrow */}
        <div style={fade(0)}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: '28px',
            }}
          >
            <span
              style={{
                width: '20px',
                height: '1px',
                backgroundColor: 'var(--accent)',
                display: 'inline-block',
              }}
            />
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1
          style={{
            ...fade(100),
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(52px, 9vw, 112px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 0.95,
            color: 'var(--text-primary)',
            marginBottom: '20px',
          }}
        >
          Abdullah Umer
        </h1>

        {/* Role */}
        <div style={fade(200)}>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(16px, 2.5vw, 22px)',
              fontWeight: 400,
              color: 'var(--text-secondary)',
              letterSpacing: '-0.01em',
              marginBottom: '32px',
            }}
          >
            Full-Stack &amp; Mobile Software Engineer
          </p>
        </div>

        {/* Tagline */}
        <div style={fade(300)}>
          <p
            style={{
              fontSize: 'clamp(14px, 1.8vw, 17px)',
              color: 'var(--text-secondary)',
              maxWidth: '480px',
              lineHeight: 1.7,
              marginBottom: '44px',
              fontWeight: 400,
            }}
          >
            I build thoughtful mobile and web applications with Flutter, Laravel, and modern backend technologies.
          </p>
        </div>

        {/* CTA Buttons */}
        <div style={{ ...fade(400), display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '52px' }}>
          <button
            id="hero-view-work"
            onClick={() => handleScroll('#projects')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              backgroundColor: 'var(--accent)',
              color: '#0a0a0a',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.01em',
              transition: 'opacity 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            View My Work <ArrowRight size={15} />
          </button>

          <button
            id="hero-contact"
            onClick={() => handleScroll('#contact')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              backgroundColor: 'transparent',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              letterSpacing: '0.01em',
              transition: 'border-color 0.2s, color 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Get In Touch
          </button>
        </div>

        {/* Social links */}
        <div style={{ ...fade(500), display: 'flex', gap: '20px' }}>
          {[
            { href: 'https://github.com/abdullahomar321', icon: <GithubIcon size={17} />, label: 'GitHub' },
            { href: 'https://www.linkedin.com/in/abdullah-umer-310707331/?isSelfProfile=true', icon: <LinkedinIcon size={17} />, label: 'LinkedIn' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              id={`hero-social-${link.label.toLowerCase()}`}
              aria-label={link.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: 450,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom border */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--border), transparent)',
        }}
      />
    </section>
  )
}
