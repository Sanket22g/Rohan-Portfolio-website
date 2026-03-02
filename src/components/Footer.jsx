import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail, FiHeart } from 'react-icons/fi'

const navLinks = ['About','Skills','Projects','Education','Certifications','Contact']

export default function Footer() {
  const scroll = id => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      background: 'var(--bg)',
      borderTop: '1px solid var(--border)',
      padding: '2.5rem 5%',
    }}>
      <div style={{
        maxWidth: 1200, margin: 'auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.8rem',
      }}>
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            fontFamily: 'var(--mono)', fontSize: '1.3rem', fontWeight: 800,
            background: 'linear-gradient(135deg,#6c63ff,#22d3ee)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            cursor: 'pointer',
          }}
        >
          &lt;RP /&gt;
        </motion.div>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {navLinks.map(l => (
            <motion.button
              key={l}
              onClick={() => scroll(l)}
              whileHover={{ color: '#a78bfa' }}
              style={{
                background: 'none', border: 'none', color: 'var(--muted)',
                fontSize: '.84rem', cursor: 'pointer', fontFamily: 'var(--font)',
                transition: 'color .3s',
              }}
            >
              {l}
            </motion.button>
          ))}
        </div>

        {/* Socials */}
        <div style={{ display: 'flex', gap: '.8rem' }}>
          {[
            { Icon: FiLinkedin, href: 'https://www.linkedin.com/in/rohan-pansare-b94b452b5/', color: '#0a66c2' },
            { Icon: FiGithub, href: 'https://github.com/rohanpansare9699', color: '#e2e8f0' },
            { Icon: FiMail, href: 'mailto:rohan.v.pansare@gmail.com', color: '#ec4899' },
          ].map(({ Icon, href, color }) => (
            <motion.a
              key={href} href={href} target="_blank" rel="noreferrer"
              whileHover={{ y: -3, borderColor: color, color }}
              style={{
                width: 40, height: 40, borderRadius: '50%',
                border: '1.5px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--muted)', fontSize: '1rem',
                transition: 'all .3s',
              }}
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '.8rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
        Designed & Built with <FiHeart style={{ display: 'inline', color: '#ec4899', verticalAlign: 'middle' }} /> by{' '}
        <span style={{ color: 'var(--a2)', fontWeight: 600 }}>Rohan Pansare</span> · © 2026 · All Rights Reserved
      </div>
    </footer>
  )
}
