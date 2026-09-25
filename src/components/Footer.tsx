import { GithubIcon, LinkedinIcon } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '28px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 450 }}>
          © {year} Abdullah Umer. Built with React + Vite + TypeScript.
        </p>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a
            href="https://github.com/abdullahomar321"
            target="_blank"
            rel="noopener noreferrer"
            id="footer-github"
            aria-label="GitHub"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <GithubIcon size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/abdullah-umer-310707331/?isSelfProfile=true"
            target="_blank"
            rel="noopener noreferrer"
            id="footer-linkedin"
            aria-label="LinkedIn"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <LinkedinIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
