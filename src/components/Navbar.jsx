import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const links = ['About','Skills','Projects','Education','Certifications','Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: .6, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1rem 5%',
          background: scrolled ? 'rgba(5,11,24,0.93)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(108,99,255,0.2)' : '1px solid transparent',
          transition: 'all .4s ease',
          boxShadow: scrolled ? '0 0 40px rgba(108,99,255,0.15)' : 'none',
        }}
      >
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            fontFamily: 'var(--mono)', fontSize: '1.35rem', fontWeight: 800,
            background: 'linear-gradient(135deg, #6c63ff, #22d3ee)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            cursor: 'pointer',
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          &lt;RP /&gt;
        </motion.div>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '1.8rem', listStyle: 'none', alignItems: 'center' }}
          className="nav-desktop">
          {links.map(l => (
            <li key={l}>
              <motion.button
                onClick={() => scrollTo(l)}
                whileHover={{ color: '#e2e8f0' }}
                style={{
                  background: 'none', border: 'none', color: 'var(--muted)',
                  fontSize: '.88rem', fontWeight: 500, cursor: 'pointer',
                  fontFamily: 'var(--font)', position: 'relative', padding: '4px 0',
                }}
              >
                {l}
                <motion.span
                  layoutId="underline"
                  style={{
                    position: 'absolute', bottom: 0, left: 0, right: '100%', height: '2px',
                    background: 'linear-gradient(90deg,#6c63ff,#22d3ee)',
                    borderRadius: '2px',
                  }}
                  whileHover={{ right: 0 }}
                  transition={{ duration: .25 }}
                />
              </motion.button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href="mailto:rohan.v.pansare@gmail.com"
          whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(108,99,255,0.55)' }}
          whileTap={{ scale: 0.97 }}
          className="nav-desktop"
          style={{
            padding: '.5rem 1.4rem',
            background: 'linear-gradient(135deg,#6c63ff,#7c3aed)',
            borderRadius: '50px', fontSize: '.83rem', fontWeight: 600,
            color: '#fff', boxShadow: '0 0 20px rgba(108,99,255,0.35)',
          }}
        >
          Hire Me
        </motion.a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          className="nav-mobile"
          style={{
            background: 'none', border: 'none', color: 'var(--text)',
            fontSize: '1.5rem', cursor: 'pointer', display: 'none',
          }}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '75vw', maxWidth: 320,
              zIndex: 2000, background: 'rgba(10,22,40,0.98)', backdropFilter: 'blur(20px)',
              borderLeft: '1px solid rgba(108,99,255,0.2)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: '2rem',
              padding: '2rem',
            }}
          >
            <button onClick={() => setOpen(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text)', fontSize: '1.5rem', cursor: 'pointer' }}>
              <FiX />
            </button>
            {links.map((l, i) => (
              <motion.button
                key={l}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => scrollTo(l)}
                style={{
                  background: 'none', border: 'none', color: 'var(--text)',
                  fontSize: '1.3rem', fontWeight: 600, cursor: 'pointer',
                  fontFamily: 'var(--font)',
                }}
              >
                {l}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media(max-width:820px){
          .nav-desktop{display:none!important}
          .nav-mobile{display:block!important}
        }
      `}</style>
    </>
  )
}
