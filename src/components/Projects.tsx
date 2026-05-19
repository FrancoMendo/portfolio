import { motion } from 'framer-motion';
import { Lock, ArrowUpRight, Circle } from 'lucide-react';
import { projects } from '../data/portfolio';

const statusColor = {
  'In Progress': '#06b6d4',
  Shipped: '#22c55e',
};

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
      style={{
        padding: '32px',
        borderRadius: 16,
        border: '1px solid #1e2530',
        background: '#12151c',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = '#7c3aed50';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = '#1e2530';
      }}
    >
      {/* Top glow on hover */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: 1,
        background: 'linear-gradient(90deg, transparent, #7c3aed, transparent)',
        opacity: 0.6,
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <h3 style={{
          fontSize: 18,
          fontWeight: 700,
          color: '#e2e8f0',
          lineHeight: 1.3,
        }}>
          {project.name}
        </h3>
        <div style={{ display: 'flex', gap: 8, flexShrink: 0, alignItems: 'center' }}>
          {project.confidential && (
            <span title="Confidential" style={{ color: '#64748b' }}>
              <Lock size={14} />
            </span>
          )}
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: '3px 10px',
            borderRadius: 999,
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 500,
            color: statusColor[project.status as keyof typeof statusColor] || '#94a3b8',
            border: `1px solid ${statusColor[project.status as keyof typeof statusColor] || '#94a3b8'}40`,
            background: `${statusColor[project.status as keyof typeof statusColor] || '#94a3b8'}10`,
          }}>
            <Circle size={5} fill="currentColor" />
            {project.status}
          </span>
        </div>
      </div>

      <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.65 }}>
        {project.description}
      </p>

      {/* Tech tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto' }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: '#7c3aed',
              padding: '3px 10px',
              borderRadius: 6,
              border: '1px solid rgba(124,58,237,0.25)',
              background: 'rgba(124,58,237,0.08)',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: '100px 24px',
        background: 'rgba(18,21,28,0.5)',
        borderTop: '1px solid #1e2530',
        borderBottom: '1px solid #1e2530',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: '#7c3aed',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 12,
          }}>
            // projects
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 800,
            color: '#e2e8f0',
            letterSpacing: '-1px',
          }}>
            What I've Built
          </h2>
          <div style={{
            width: 48,
            height: 3,
            background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
            margin: '16px auto 0',
            borderRadius: 2,
          }} />
          <p style={{ color: '#64748b', marginTop: 16, fontSize: 14, fontFamily: "'JetBrains Mono', monospace" }}>
            <Lock size={12} style={{ display: 'inline', marginRight: 6 }} />
            Some details are confidential — tech stack and scope are public
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
