import { Mail, ArrowRight, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contactLinks = [
  {
    id: 'contact-email',
    icon: <Mail size={18} />,
    label: 'Email',
    value: 'abdullahomer.0504@gmail.com',
    href: 'mailto:abdullahomer.0504@gmail.com',
    showArrow: false,
  },
  {
    id: 'contact-phone/Whatsapp',
    icon: <Phone size={18} />,
    label: 'Phone',
    value: '+92 334-3676098',
    href: 'tel:+923343676098',
    showArrow: false,
  },
  {
    id: 'contact-github',
    icon: <GithubIcon size={18} />,
    label: 'GitHub',
    value: 'github.com/abdullahomar321',
    href: 'https://github.com/abdullahomar321',
    showArrow: true,
  },
  {
    id: 'contact-linkedin',
    icon: <LinkedinIcon size={18} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/abdullah-umer-310707331',
    href: 'https://www.linkedin.com/in/abdullah-umer-310707331/?isSelfProfile=true',
    showArrow: true,
  },
]

export default function Contact() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="contact"
      aria-label="Contact"
      style={{
        padding: '140px 24px',
        borderTop: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gradient */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(201,168,108,0.035) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={ref}
        style={{
          maxWidth: '680px',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <span
          style={{
            display: 'block',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '20px',
          }}
        >
          Contact
        </span>

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 700,
            letterSpacing: '-0.035em',
            lineHeight: 1.05,
            color: 'var(--text-primary)',
            marginBottom: '20px',
          }}
        >
          Have a project in mind?
          <br />
          <span style={{ color: 'var(--accent)' }}>Let's build it.</span>
        </h2>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '52px',
            maxWidth: '440px',
            margin: '0 auto 52px',
          }}
        >
          I'm open to internship opportunities, junior engineering roles, and freelance projects. Reach out through any of the channels below.
        </p>

        {/* Contact links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '440px', margin: '0 auto' }}>
          {contactLinks.map((link, i) => (
            <a
              key={link.id}
              id={link.id}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px 20px',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                textDecoration: 'none',
                backgroundColor: 'var(--bg-surface)',
                transition: 'border-color 0.25s, transform 0.25s, background-color 0.25s',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(12px)',
                transitionDelay: `${i * 80 + 100}ms`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.backgroundColor = 'var(--bg-elevated)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.backgroundColor = 'var(--bg-surface)'
              }}
            >
              <span style={{ color: 'var(--accent)', display: 'flex', flexShrink: 0 }}>{link.icon}</span>
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '2px' }}>
                  {link.label}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 450 }}>
                  {link.value}
                </div>
              </div>
              {link.showArrow && <ArrowRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
