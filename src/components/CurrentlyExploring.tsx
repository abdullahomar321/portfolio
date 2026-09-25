import { useScrollReveal } from '../hooks/useScrollReveal'

const items = [
  'Backend Engineering',
  'Java (Springboot)',
  'Kubernetes',
  'AWS / DevOps',
  'RAG',
  'System Design',
  'Go Lang',
]

export default function CurrentlyExploring() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="exploring"
      aria-label="Currently exploring"
      style={{ padding: '80px 24px', borderTop: '1px solid var(--border)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          ref={ref}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '20px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
            }}
          >
            Currently exploring
          </span>

          <div
            style={{
              width: '1px',
              height: '18px',
              backgroundColor: 'var(--border)',
              flexShrink: 0,
            }}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {items.map((item, i) => (
              <span
                key={item}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '6px 14px',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '4px',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  fontWeight: 450,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(8px)',
                  transition: `opacity 0.5s ease ${i * 60 + 200}ms, transform 0.5s ease ${i * 60 + 200}ms`,
                  cursor: 'default',
                }}
              >
                <span
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent)',
                    opacity: 0.6,
                    flexShrink: 0,
                  }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
