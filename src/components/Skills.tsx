import { useScrollReveal } from '../hooks/useScrollReveal'

interface SkillGroup {
  label: string
  skills: { name: string; level?: 'strong' | 'growing' | 'exploring' }[]
}

const skillGroups: SkillGroup[] = [
  {
    label: 'Mobile',
    skills: [
      { name: 'Flutter', level: 'strong' },
      { name: 'Dart', level: 'strong' },
      { name: 'React Native', level: 'growing' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Laravel', level: 'strong' },
      { name: 'PHP', level: 'strong' },
      { name: 'FastAPI', level: 'strong' },
      { name: 'Python', level: 'strong' },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 'growing' },
      { name: 'Firebase', level: 'strong' },
      { name: 'Supabase', level: 'growing' },
      { name: 'Redis', level: 'growing' },
    ],
  },
  {
    label: 'DevOps',
    skills: [
      { name: 'Docker', level: 'exploring' },
      { name: 'AWS', level: 'exploring' },
      { name: 'Git', level: 'strong' },
      { name: 'CI/CD', level: 'exploring' },
    ],
  },
  {
    label: 'AI & APIs',
    skills: [
      { name: 'Gemini API', level: 'growing' },
      { name: 'RAG', level: 'exploring' },
      { name: 'REST APIs', level: 'strong' },
    ],
  },
]

const levelStyles: Record<string, React.CSSProperties> = {
  strong: {
    border: '1px solid rgba(201,168,108,0.35)',
    color: 'var(--accent)',
    backgroundColor: 'rgba(201,168,108,0.06)',
  },
  growing: {
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    backgroundColor: 'transparent',
  },
  exploring: {
    border: '1px solid var(--border-subtle)',
    color: 'var(--text-muted)',
    backgroundColor: 'transparent',
  },
}

export default function Skills() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section
      id="skills"
      aria-label="Skills"
      style={{
        padding: '120px 24px',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        backgroundColor: 'var(--bg-surface)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={ref}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            marginBottom: '64px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}
          >
            Skills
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
            Technologies I work with
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>
            <span style={{ color: 'var(--accent)', marginRight: '6px' }}>●</span> Strong &nbsp;
            <span style={{ color: 'var(--text-secondary)', marginRight: '6px' }}>●</span> Growing &nbsp;
            <span style={{ color: 'var(--text-muted)', marginRight: '6px' }}>●</span> Exploring
          </p>
        </div>

        {/* Skill groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {skillGroups.map((group, gi) => (
            <div
              key={group.label}
              style={{
                display: 'grid',
                gridTemplateColumns: '120px 1fr',
                gap: '24px',
                alignItems: 'start',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 0.6s ease ${gi * 80 + 100}ms, transform 0.6s ease ${gi * 80 + 100}ms`,
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  paddingTop: '6px',
                }}
              >
                {group.label}
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {group.skills.map(skill => (
                  <span
                    key={skill.name}
                    style={{
                      display: 'inline-block',
                      padding: '6px 14px',
                      borderRadius: '5px',
                      fontSize: '13px',
                      fontWeight: 500,
                      letterSpacing: '0.01em',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      cursor: 'default',
                      ...(levelStyles[skill.level || 'growing']),
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
