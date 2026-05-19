import { motion } from 'framer-motion';
import { timeline } from '../data/portfolio';

export default function Timeline() {
  return (
    <section id="timeline" style={{ padding: '100px 24px', maxWidth: 800, margin: '0 auto' }}>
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
          // experience
        </span>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 44px)',
          fontWeight: 800,
          color: '#e2e8f0',
          letterSpacing: '-1px',
        }}>
          Career Timeline
        </h2>
        <div style={{
          width: 48,
          height: 3,
          background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
          margin: '16px auto 0',
          borderRadius: 2,
        }} />
      </div>

      <div style={{ position: 'relative' }}>
        {/* Vertical line */}
        <div style={{
          position: 'absolute',
          left: 24,
          top: 0,
          bottom: 0,
          width: 2,
          background: 'linear-gradient(180deg, #7c3aed, #06b6d4, transparent)',
          borderRadius: 1,
        }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              style={{
                display: 'flex',
                gap: 32,
                paddingLeft: 60,
                paddingBottom: i < timeline.length - 1 ? 48 : 0,
                position: 'relative',
              }}
            >
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: 16,
                top: 6,
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: item.current
                  ? 'linear-gradient(135deg, #7c3aed, #06b6d4)'
                  : '#1e2530',
                border: `2px solid ${item.current ? '#7c3aed' : '#334155'}`,
                boxShadow: item.current ? '0 0 12px rgba(124,58,237,0.6)' : 'none',
                zIndex: 1,
                flexShrink: 0,
              }} />

              {/* Card */}
              <div style={{
                flex: 1,
                padding: '24px 28px',
                borderRadius: 14,
                border: `1px solid ${item.current ? 'rgba(124,58,237,0.3)' : '#1e2530'}`,
                background: item.current ? 'rgba(124,58,237,0.05)' : '#12151c',
                position: 'relative',
              }}>
                {item.current && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
                    borderRadius: '14px 14px 0 0',
                  }} />
                )}

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginBottom: 8,
                }}>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#e2e8f0', marginBottom: 2 }}>
                      {item.role}
                    </h3>
                    <span style={{ fontSize: 13, color: '#7c3aed', fontWeight: 500 }}>
                      {item.company}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 12,
                    color: '#64748b',
                    padding: '3px 10px',
                    borderRadius: 6,
                    border: '1px solid #1e2530',
                    background: '#0d0f14',
                    whiteSpace: 'nowrap',
                  }}>
                    {item.year}
                  </span>
                </div>

                <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.65, marginBottom: 14 }}>
                  {item.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: '#06b6d4',
                        padding: '2px 8px',
                        borderRadius: 5,
                        border: '1px solid rgba(6,182,212,0.2)',
                        background: 'rgba(6,182,212,0.06)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
