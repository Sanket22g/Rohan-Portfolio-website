import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi'
import { HiOutlineChartBar, HiOutlineDatabase } from 'react-icons/hi'
import { SiPython, SiMysql } from 'react-icons/si'
import rohanPhoto from '../assets/rohan.png'

const roles = ['Data Analyst', 'SQL Developer', 'Power BI Expert', 'Python Programmer', 'Business Analyst']

function TypedText() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const cur = roles[roleIdx]
    const speed = isDeleting ? 50 : 90
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(cur.slice(0, text.length + 1))
        if (text.length + 1 === cur.length) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        setText(cur.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setIsDeleting(false)
          setRoleIdx(i => (i + 1) % roles.length)
        }
      }
    }, speed)
    return () => clearTimeout(timer)
  }, [text, isDeleting, roleIdx])

  return (
    <span style={{ color: 'var(--a2)', fontWeight: 600 }}>
      {text}
      <span style={{ animation: 'blink 1s step-end infinite', borderRight: '2px solid var(--a2)', marginLeft: 2 }} />
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </span>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: .6, ease: 'easeOut' } }
}

export default function Hero() {
  return (
    <section id="home" style={{
      position: 'relative', zIndex: 1,
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '0 5%', overflow: 'hidden',
    }}>
      {/* Radial glow backgrounds */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 75% 55% at 65% 40%, rgba(108,99,255,0.13) 0%, transparent 70%),
          radial-gradient(ellipse 50% 40% at 20% 75%, rgba(34,211,238,0.07) 0%, transparent 60%)
        `,
      }} />

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '4rem', alignItems: 'center',
        width: '100%', maxWidth: 1200, margin: 'auto',
      }} className="hero-grid">

        {/* ── LEFT ── */}
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Badge */}
          <motion.div variants={item} style={{
            display: 'inline-flex', alignItems: 'center', gap: '.5rem',
            padding: '.35rem 1rem',
            background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.25)',
            borderRadius: '50px', marginBottom: '1.2rem', fontSize: '.78rem',
            color: 'var(--a2)', fontFamily: 'var(--mono)',
          }}>
            <span className="pulse-dot" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.h1 variants={item} style={{
            fontSize: 'clamp(2.8rem,5.5vw,4.8rem)',
            fontWeight: 900, lineHeight: 1.05, letterSpacing: '-2px',
            marginBottom: '.55rem',
          }}>
            Hi, I'm<br />
            <span className="grad">Rohan Pansare</span>
          </motion.h1>

          {/* Typed role */}
          <motion.div variants={item} style={{ fontSize: '1.25rem', marginBottom: '1.3rem', minHeight: '2rem' }}>
            <TypedText />
          </motion.div>

          {/* Desc */}
          <motion.p variants={item} style={{
            color: 'var(--muted)', fontSize: '.97rem', maxWidth: 480,
            marginBottom: '2rem', lineHeight: 1.85,
          }}>
            A <strong style={{ color: 'var(--text)' }}>Data Analyst</strong> with practical experience in SQL, Excel, Power BI, and Python
            to analyze datasets and generate business insights — building dashboards, writing optimised queries,
            and automating reports to support data-driven decision-making.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <motion.button
              className="btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            >
              View My Work <FiArrowRight />
            </motion.button>
            <motion.button
              className="btn-outline"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            >
              <FiMail /> Let's Talk
            </motion.button>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {[
              { Icon: FiLinkedin, href: 'https://www.linkedin.com/in/rohan-pansare-b94b452b5/', color: '#0a66c2' },
              { Icon: FiGithub, href: 'https://github.com/rohanpansare9699', color: '#e2e8f0' },
              { Icon: FiMail, href: 'mailto:rohan.v.pansare@gmail.com', color: '#ec4899' },
            ].map(({ Icon, href, color }) => (
              <motion.a
                key={href} href={href} target="_blank" rel="noreferrer"
                whileHover={{ y: -4, borderColor: color, color }}
                style={{
                  width: 42, height: 42, borderRadius: '50%',
                  border: '1.5px solid rgba(108,99,255,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.05rem', color: 'var(--muted)',
                  transition: 'all .3s',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Photo Card ── */}
        <motion.div
          initial={{ opacity: 0, scale: .85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .8, delay: .3, ease: 'easeOut' }}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
        >
          {/* Spinning ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: 340, height: 340,
              borderRadius: '50%',
              border: '2px solid transparent',
              borderTopColor: 'rgba(108,99,255,0.6)',
              borderRightColor: 'rgba(34,211,238,0.4)',
            }}
          />
          {/* Outer glow ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: 370, height: 370,
              borderRadius: '50%',
              border: '1px dashed rgba(167,139,250,0.3)',
            }}
          />

          {/* Photo Card */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            style={{
              width: 300, height: 340,
              borderRadius: 28,
              overflow: 'hidden',
              border: '1.5px solid rgba(108,99,255,0.4)',
              boxShadow: '0 0 60px rgba(108,99,255,0.3), 0 0 120px rgba(34,211,238,0.1)',
              position: 'relative',
              zIndex: 1,
              background: 'var(--bg3)',
            }}
          >
            <img
              src={rohanPhoto}
              alt="Rohan Pansare"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
            />
            {/* Gradient overlay at bottom */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%',
              background: 'linear-gradient(to top, rgba(5,11,24,0.95), transparent)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'flex-end', padding: '1.2rem', textAlign: 'center',
            }}>
              <div style={{ fontWeight: 800, fontSize: '1.15rem' }}>Rohan Pansare</div>
              <div style={{ color: 'var(--a2)', fontSize: '.82rem', fontWeight: 500 }}>Data Analyst · Pune 🇮🇳</div>
            </div>
          </motion.div>

          {/* Floating badges */}
          {[
            { icon: <HiOutlineChartBar style={{ color: '#f97316' }} />, label: 'Power BI', top: '15%', left: '-25%', delay: 0 },
            { icon: <SiPython style={{ color: '#3b82f6' }} />, label: 'Python', bottom: '25%', left: '-22%', delay: .5 },
            { icon: <SiMysql style={{ color: '#22d3ee' }} />, label: 'SQL', bottom: '10%', right: '-20%', delay: 1 },
          ].map(({ icon, label, top, bottom, left, right, delay }) => (
            <motion.div
              key={label}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeInOut' }}
              style={{
                position: 'absolute', top, bottom, left, right,
                padding: '.45rem .9rem',
                background: 'rgba(5,11,24,0.92)',
                border: '1px solid rgba(108,99,255,0.3)',
                borderRadius: 12,
                display: 'flex', alignItems: 'center', gap: '.45rem',
                fontSize: '.78rem', fontWeight: 600,
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
                whiteSpace: 'nowrap', zIndex: 2,
              }}
            >
              {icon} {label}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.4rem',
          color: 'var(--muted)', fontSize: '.75rem', fontFamily: 'var(--mono)',
        }}
      >
        <span>scroll down</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
      </motion.div>

      <style>{`
        @media(max-width:900px){ .hero-grid{grid-template-columns:1fr!important; text-align:center} }
        @media(max-width:900px) .hero-grid>div:last-child{display:none}
      `}</style>
    </section>
  )
}
