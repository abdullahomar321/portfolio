import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { useNavScroll } from '../hooks/useNavScroll'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const scrolled = useNavScroll(20)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        backgroundColor: scrolled ? 'rgba(10,10,10,0.96)' : 'rgba(10,10,10,0)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'background-color 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
      }}
    >
      <nav
        style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}
        aria-label="Main navigation"
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <a
            href="#"
            id="nav-logo"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '18px',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              letterSpacing: '-0.02em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-primary)')}
          >
            Abdullah Umer
          </a>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="hidden-mobile">
            <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  id={`nav-${link.label.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  style={{
                    fontSize: '13px',
                    fontWeight: 450,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    letterSpacing: '0.01em',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '16px', borderLeft: '1px solid var(--border)' }}>
              <a
                href="https://github.com/abdullahomar321"
                target="_blank"
                rel="noopener noreferrer"
                id="nav-github"
                aria-label="GitHub Profile"
                style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <GithubIcon size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/abdullah-umer-310707331/?isSelfProfile=true"
                target="_blank"
                rel="noopener noreferrer"
                id="nav-linkedin"
                aria-label="LinkedIn Profile"
                style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <LinkedinIcon size={17} />
              </a>
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            id="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '4px',
            }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingBottom: '20px',
              backgroundColor: 'rgba(10,10,10,0.98)',
            }}
            className="show-mobile"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  id={`nav-mobile-${link.label.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  style={{
                    padding: '14px 0',
                    fontSize: '15px',
                    fontWeight: 450,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    borderBottom: '1px solid var(--border-subtle)',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ display: 'flex', gap: '16px', paddingTop: '16px' }}>
                <a href="https://github.com/abdullahomar321" target="_blank" rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', textDecoration: 'none' }}>
                  <GithubIcon size={16} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/abdullah-umer-310707331/?isSelfProfile=true" target="_blank" rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', textDecoration: 'none' }}>
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  )
}
