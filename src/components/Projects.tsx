import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './icons'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface Project {
  id: string
  title: string
  category: string
  description: string
  longDescription: string
  stack: string[]
  github?: string
  demo?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    id: 'trackit',
    title: 'Trackit',
    category: 'Fintech & Mobile App',
    description: 'Budget tracker, bill splitting & financial transactions',
    longDescription:
      'Trackit is a budget tracker, bill splitting, and financial transaction app designed to simplify personal and group finances. Track spending across accounts, split expenses seamlessly with friends, and manage financial transactions effortlessly.',
    stack: ['Flutter', 'Laravel', 'PostgreSQL', 'REST APIs', 'Stripe', 'Hive'],
    featured: true,
    github: 'https://github.com/abdullahomar321',
  },
  {
    id: 'triptation',
    title: 'TripTation',
    category: 'AI & Travel Tech',
    description: 'AI trip planning & visa policy review',
    longDescription:
      'TripTation plans trips for clients and reviews their visa policy and expiration via AI. It generates customized itineraries while automatically evaluating international visa requirements and validity windows for seamless travel.',
    stack: ['Flutter', 'FastAPI', 'Python', 'AI / LLM Integration', 'REST APIs'],
    github: 'https://github.com/abdullahomar321',
  },
  {
    id: 'foodsie',
    title: 'Foodsie',
    category: 'Mobile & Consumer App',
    description: 'Restaurant discovery & rating platform',
    longDescription:
      'Foodsie allows users to view available restaurants and rate them. Features a clean, visually engaging mobile interface for discovering local eateries, reading authentic community feedback, and submitting restaurant reviews.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Supabase'],
    github: 'https://github.com/abdullahomar321',
  },
  {
    id: 'Kaamyab',
    title: 'Kaamyab',
    category: 'Customer Care',
    description: 'Blue Collar worker delivery service',
    longDescription:
      'Kaamyab allows users to order blue collar workers from home, request services and pay workers online without leaving their home.',
    stack: ['Flutter', 'Node JS', 'SupaBase'],
    github: 'https://github.com/abdullahomar321',
  },
  {
    id: 'studybuddy',
    title: 'Study Buddy',
    category: 'EdTech & Generative AI',
    description: 'AI note generator & exam routine planner',
    longDescription:
      'Study Buddy uses AI and LLM integration to generate and save notes and plan exam routines. It converts raw study materials into organized notes and generates tailored exam preparation schedules to optimize student productivity.',
    stack: ['Flutter', 'FastAPI', 'Python', 'LLM / Gemini API', 'PostgreSQL'],
    github: 'https://github.com/abdullahomar321',
  },
  {
    id: 'flutter-ui-kit',
    title: 'Flutter UI Kit',
    category: 'Developer Tooling & UI Kit',
    description: 'Dashboard UI kit with nav bar & hero icons',
    longDescription:
      'A Flutter UI kit for dashboards that incorporates a navigation bar and three hero icons, replacing hardcoded UI code and making development significantly easier, faster, and more maintainable.',
    stack: ['Flutter', 'Dart', 'UI Component Library'],
    github: 'https://github.com/abdullahomar321',
  },
]

function StackBadge({ label }: { label: string }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 10px',
        border: '1px solid var(--border)',
        borderRadius: '4px',
        fontSize: '11px',
        color: 'var(--text-muted)',
        fontWeight: 500,
        letterSpacing: '0.01em',
      }}
    >
      {label}
    </span>
  )
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { ref, isVisible } = useScrollReveal()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      id={`project-${project.id}`}
      style={{
        border: '1px solid var(--border)',
        borderRadius: '12px',
        backgroundColor: 'var(--bg-surface)',
        padding: featured ? '32px' : '28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s',
        borderColor: hovered
          ? featured
            ? 'rgba(201,168,108,0.35)'
            : 'rgba(255,255,255,0.12)'
          : 'var(--border)',
        boxShadow: hovered && featured ? '0 8px 32px rgba(201,168,108,0.05)' : 'none',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        opacity: isVisible ? 1 : 0,
        transitionDuration: isVisible ? undefined : '0s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div>
        {/* Top meta */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {featured && (
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  border: '1px solid rgba(201,168,108,0.3)',
                  padding: '3px 9px',
                  borderRadius: '3px',
                }}
              >
                Featured
              </span>
            )}
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: featured ? 'var(--text-secondary)' : 'var(--text-muted)',
              }}
            >
              {project.category}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <GithubIcon size={18} />
              </a>
            )}
            {project.demo && project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Live Demo`}
                style={{ color: 'var(--text-muted)', transition: 'color 0.2s', display: 'flex' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: featured ? '24px' : '20px',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginBottom: '12px',
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: featured ? '15px' : '14px',
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
            marginBottom: '24px',
          }}
        >
          {project.longDescription}
        </p>
      </div>

      {/* Stack Badges */}
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
          {project.stack.map(s => (
            <StackBadge key={s} label={s} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useScrollReveal()

  const featuredProject = projects.find(p => p.featured) || projects[0]
  const otherProjects = projects.filter(p => p.id !== featuredProject.id)

  return (
    <section
      id="projects"
      aria-label="Projects"
      style={{ padding: '120px 24px' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div
          ref={ref}
          style={{
            marginBottom: '48px',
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
            Projects
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(28px, 3.5vw, 40px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              marginBottom: '10px',
            }}
          >
            Featured Software &amp; Applications
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '520px', lineHeight: 1.6 }}>
            Mobile products, full-stack systems, and developer tooling engineered with Flutter, Laravel, and AI integrations.
          </p>
        </div>

        {/* Featured Project */}
        <div style={{ marginBottom: '24px' }}>
          <ProjectCard project={featuredProject} featured />
        </div>

        {/* Grid for remaining projects */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {otherProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

