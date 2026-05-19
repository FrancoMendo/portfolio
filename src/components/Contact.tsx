import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const links = [
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/franco',
    href: 'https://github.com',
    color: '#e2e8f0',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/franco',
    href: 'https://linkedin.com',
    color: '#0a66c2',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'franco@email.com',
    href: 'mailto:franco@email.com',
    color: '#7c3aed',
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: '100px 24px',
        background: 'rgba(18,21,28,0.5)',
        borderTop: '1px solid #1e2530',
      }}
    >
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: '#7c3aed',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 12,
          }}>
            // contact
          </span>
          <h2 style={{
            fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 800,
            color: '#e2e8f0',
            letterSpacing: '-1px',
            marginBottom: 16,
          }}>
            Let's Work Together
          </h2>
          <div style={{
            width: 48,
            height: 3,
            background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
            margin: '0 auto 24px',
            borderRadius: 2,
          }} />
          <p style={{ fontSize: 16, color: '#94a3b8', lineHeight: 1.7, marginBottom: 48 }}>
            Open to new opportunities, collaborations, and interesting projects.
            Drop a message or connect on any platform below.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            marginBottom: 48,
          }}
        >
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              whileHover={{ x: 4 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '20px 24px',
                borderRadius: 14,
                border: '1px solid #1e2530',
                background: '#12151c',
                textDecoration: 'none',
                color: '#e2e8f0',
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${link.color}50`;
                (e.currentTarget as HTMLElement).style.background = `${link.color}08`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = '#1e2530';
                (e.currentTarget as HTMLElement).style.background = '#12151c';
              }}
            >
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: `${link.color}15`,
                border: `1px solid ${link.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: link.color,
                flexShrink: 0,
              }}>
                <link.icon size={20} />
              </div>
              <div style={{ textAlign: 'left', flex: 1 }}>
                <div style={{ fontSize: 13, color: '#64748b', marginBottom: 2 }}>{link.label}</div>
                <div style={{ fontSize: 15, fontWeight: 500 }}>{link.value}</div>
              </div>
              <span style={{ color: '#334155', fontSize: 16 }}>→</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="mailto:franco@email.com"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 32px',
            borderRadius: 10,
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            color: 'white',
            fontWeight: 700,
            fontSize: 16,
            textDecoration: 'none',
            boxShadow: '0 0 30px rgba(124,58,237,0.35)',
          }}
        >
          <Send size={18} />
          Send Message
        </motion.a>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: 80,
        paddingTop: 32,
        borderTop: '1px solid #1e2530',
        textAlign: 'center',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        color: '#334155',
      }}>
        <span style={{ color: '#7c3aed' }}>&lt;</span>
        Franco
        <span style={{ color: '#06b6d4' }}>/&gt;</span>
        {' '}— Built with React + TypeScript
      </div>
    </section>
  );
}
