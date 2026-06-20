import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/portfolio';

const techColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  HTML: '#e34f26',
  CSS: '#1572b6',
  React: '#61dafb',
  'React Native': '#61dafb',
  'Tailwind CSS': '#06b6d4',
  Tauri: '#ffc131',
  'Node.js': '#68a063',
  Express: '#ffffff',
  PostgreSQL: '#336791',
  MySQL: '#4479a1',
  'Drizzle ORM': '#c5f74f',
  'Cloudflare Workers': '#f38020',
  Wrangler: '#f38020',
  WebSockets: '#7c3aed',
  'Expo Dev': '#000020',
  iOS: '#555555',
  Claude: '#D97706',
  Gemini: '#4285F4',
  Antigravity: '#8B5CF6',
  Cursor: '#ffffff',
  Agents: '#10b981',
  Skills: '#6366f1',
  Android: '#3ddc84',
};

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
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
        {label}
      </span>
      <h2 style={{
        fontSize: 'clamp(28px, 5vw, 44px)',
        fontWeight: 800,
        color: '#e2e8f0',
        letterSpacing: '-1px',
      }}>
        {title}
      </h2>
      <div style={{
        width: 48,
        height: 3,
        background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
        margin: '16px auto 0',
        borderRadius: 2,
      }} />
    </div>
  );
}

function SkillBadge({ name, index }: { name: string; index: number }) {
  const color = techColors[name] || '#94a3b8';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ scale: 1.08, y: -2 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 16px',
        borderRadius: 8,
        border: `1px solid ${color}30`,
        background: `${color}10`,
        cursor: 'default',
        transition: 'border-color 0.2s, background 0.2s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = `${color}70`;
        (e.currentTarget as HTMLElement).style.background = `${color}20`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = `${color}30`;
        (e.currentTarget as HTMLElement).style.background = `${color}10`;
      }}
    >
      <span style={{
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: color,
        flexShrink: 0,
        boxShadow: `0 0 6px ${color}80`,
      }} />
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
        color: '#e2e8f0',
        fontWeight: 500,
      }}>
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" style={{ padding: '100px 24px', maxWidth: 1100, margin: '0 auto' }}>
      <SectionHeader label="// tech stack" title="Skills & Technologies" />

      <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: gi * 0.1, duration: 0.5 }}
            style={{
              padding: '28px 32px',
              borderRadius: 16,
              border: '1px solid #1e2530',
              background: '#12151c',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 3,
              height: '100%',
              background: 'linear-gradient(180deg, #7c3aed, #06b6d4)',
              borderRadius: '3px 0 0 3px',
            }} />

            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: '#7c3aed',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}>
              {group.category}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {group.items.map((name, i) => (
                <SkillBadge key={name} name={name} index={gi * 4 + i} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
