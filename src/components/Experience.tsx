import { useScrollReveal } from '../hooks/useScrollReveal'

interface TimelineEntry {
  id: string
  title: string
  company: string
  period: string
  description: string
  tags: string[]
}

const entries: TimelineEntry[] = [
   {
    id: 'synergy',
    title: 'Flutter Developer',
    company: 'Synergy Integrated Solutions',
    period: 'Feb 2026 —May 2026',
    description:
      'Early professional Flutter development role. Contributed to mobile application features, deepened understanding of Dart and the Flutter ecosystem.',
    tags: ['Flutter', 'Dart', 'Mobile','Laravel','FireBase'],
  },
  {
    id: 'Dot-lead',
    title: 'Flutter Developer Lead',
    company: '.dot',
    period: 'July 2026 —August 2026 ',
    description:
      'Leading Flutter development and driving technical decisions for mobile products. Establishing coding standards, reviewing architecture choices, and mentoring junior developers.',
    tags: ['Flutter', 'Dart', 'Leadership', 'Architecture'],
  },
  {
    id: 'Micromerger',
    title: 'Software Engineer Trainee',
    company: 'Micromerger',
    period: 'July 2026 —Aug 2026',
    description:
      'Built React-Native mobile features alongside backend work. Gained hands-on experience bridging frontend and backend concerns while focusing on off-line storage — REST API integration, state management, and data persistence.',
    tags: ['React-Native', 'Backend', 'REST APIs', 'Mobile'],
  },
  {
    id: 'fast-nuces',
    title: 'OOP Lab Assistant',
    company: 'FAST NUCES',
    period: 'Jan 2026 — April 2026',
    description:
      'Supported fellow students with Object-Oriented Programming concepts and lab exercises. Reinforced fundamentals while developing the ability to explain technical concepts clearly.',
    tags: ['OOP', 'C++', 'Teaching', 'Mentoring'],
  },
]

export default function Experience() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="experience"
      aria-label="Experience"
      style={{
        padding: '120px 24px',
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={ref}
          style={{
            marginBottom: '64px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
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
              marginBottom: '10px',
            }}
          >
            Experience
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(28px, 3.5vw, 40px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
            }}
          >
            Where I've worked
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '0' }}>
          {/* Vertical line — visible on wide layout */}
          <div
            style={{
              display: 'none', // hidden; we use border trick below
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {entries.map((entry, i) => (
              <TimelineItem key={entry.id} entry={entry} index={i} isLast={i === entries.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ entry, index, isLast }: { entry: TimelineEntry; index: number; isLast: boolean }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 })

  return (
    <div
      ref={ref}
      id={`exp-${entry.id}`}
      style={{
        display: 'grid',
        gridTemplateColumns: '24px 1fr',
        gap: '24px',
        paddingBottom: isLast ? '0' : '48px',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
        transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s ease ${index * 100}ms`,
      }}
    >
      {/* Dot + line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: 'var(--accent)',
            border: '2px solid var(--bg-surface)',
            boxShadow: '0 0 0 1px var(--accent)',
            flexShrink: 0,
            marginTop: '4px',
          }}
        />
        {!isLast && (
          <div
            style={{
              width: '1px',
              flex: 1,
              backgroundColor: 'var(--border)',
              marginTop: '8px',
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: '0' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '10px', marginBottom: '6px' }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '17px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            {entry.title}
          </h3>
          <span
            style={{
              fontSize: '13px',
              color: 'var(--accent)',
              fontWeight: 500,
            }}
          >
            — {entry.company}
          </span>
        </div>
        <p
          style={{
            fontSize: '12px',
            color: 'var(--text-muted)',
            fontWeight: 500,
            letterSpacing: '0.04em',
            marginBottom: '10px',
          }}
        >
          {entry.period}
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.72, marginBottom: '14px' }}>
          {entry.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {entry.tags.map(tag => (
            <span
              key={tag}
              style={{
                padding: '3px 10px',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                fontSize: '11px',
                color: 'var(--text-muted)',
                fontWeight: 500,
                letterSpacing: '0.02em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
