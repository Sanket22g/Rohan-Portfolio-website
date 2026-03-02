import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiMapPin, FiMail, FiSend, FiCheckCircle, FiLoader, FiPhone } from 'react-icons/fi'
import { FiLinkedin, FiGithub } from 'react-icons/fi'

const cInfo = [
  { icon: <FiPhone />, label: 'Phone', value: '+91 9699837706', href: 'tel:+919699837706' },
  { icon: <FiMail />, label: 'Email', value: 'rohan.v.pansare@gmail.com', href: 'mailto:rohan.v.pansare@gmail.com' },
  { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/rohan-pansare', href: 'https://www.linkedin.com/in/rohan-pansare-b94b452b5/' },
  { icon: <FiGithub />, label: 'GitHub', value: 'github.com/rohanpansare9699', href: 'https://github.com/rohanpansare9699' },
  { icon: <FiMapPin />, label: 'Location', value: 'Pune, Maharashtra, India' },
]

export default function Contact() {
  const [ref, inView] = useInView()
  const [state, setState] = useState('idle') // idle | loading | done
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setState('loading')
    setTimeout(() => {
      setState('done')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setState('idle'), 3500)
    }, 1600)
  }

  const field = (key, label, placeholder, type = 'text') => (
    <div style={{ marginBottom: '1.3rem' }}>
      <label style={{ display: 'block', fontSize: '.8rem', color: 'var(--muted)', marginBottom: '.45rem', fontWeight: 500 }}>{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
        placeholder={placeholder}
        required
        style={{
          width: '100%', padding: '.82rem 1.1rem',
          background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
          borderRadius: 12, color: 'var(--text)', fontSize: '.9rem',
          outline: 'none', fontFamily: 'var(--font)', transition: 'border .3s',
        }}
        onFocus={e => e.target.style.borderColor = '#6c63ff'}
        onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.22)'}
      />
    </div>
  )

  return (
    <section id="contact" style={{ padding: '100px 5%', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }}>
          <div className="section-label">Let's Connect</div>
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <p className="section-sub">Open to Data Analyst / Business Analyst roles. Let's build something great together!</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '4rem' }} className="contact-grid">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: .7 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.3rem' }}
          >
            {cInfo.map(({ icon, label, value, href }) => (
              <motion.div key={label} whileHover={{ x: 4 }} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 14,
                  background: 'rgba(108,99,255,0.12)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--a2)', fontSize: '1.1rem', flexShrink: 0,
                }}>{icon}</div>
                <div>
                  <div style={{ fontSize: '.73rem', color: 'var(--muted)' }}>{label}</div>
                  <div style={{ fontSize: '.92rem', fontWeight: 500 }}>
                    {href ? <a href={href} target="_blank" rel="noreferrer" style={{ transition: 'color .2s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--a2)'}
                      onMouseLeave={e => e.target.style.color = ''}
                    >{value}</a> : value}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Open-to-work badge */}
            <motion.div
              animate={{ boxShadow: ['0 0 0px rgba(52,211,153,0)', '0 0 20px rgba(52,211,153,0.2)', '0 0 0px rgba(52,211,153,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                padding: '1.4rem', marginTop: '.5rem',
                background: 'rgba(52,211,153,0.07)',
                border: '1px solid rgba(52,211,153,0.25)',
                borderRadius: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '.5rem' }}>
                <span className="pulse-dot" style={{ background: '#34d399' }} />
                <span style={{ fontWeight: 700, color: '#34d399', fontSize: '.9rem' }}>Open to Work</span>
              </div>
              <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.7 }}>
                Looking for <strong style={{ color: 'var(--text)' }}>Data Analyst / Business Analyst</strong> roles.
                Available for full-time, remote, or hybrid opportunities.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: .7, delay: .15 }}
            style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 24, padding: '2.4rem',
              backdropFilter: 'blur(20px)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                {field('name', 'Your Name', 'John Doe')}
                {field('email', 'Email', 'john@company.com', 'email')}
              </div>
              {field('subject', 'Subject', 'Data Analyst Role Opportunity')}
              <div style={{ marginBottom: '1.3rem' }}>
                <label style={{ display: 'block', fontSize: '.8rem', color: 'var(--muted)', marginBottom: '.45rem', fontWeight: 500 }}>Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about the opportunity or project..."
                  required rows={4}
                  style={{
                    width: '100%', padding: '.82rem 1.1rem',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                    borderRadius: 12, color: 'var(--text)', fontSize: '.9rem',
                    outline: 'none', fontFamily: 'var(--font)', resize: 'vertical',
                    transition: 'border .3s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#6c63ff'}
                  onBlur={e => e.target.style.borderColor = 'rgba(108,99,255,0.22)'}
                />
              </div>
              <motion.button
                type="submit"
                disabled={state !== 'idle'}
                whileHover={state === 'idle' ? { scale: 1.02, boxShadow: '0 12px 40px rgba(108,99,255,0.55)' } : {}}
                whileTap={state === 'idle' ? { scale: .98 } : {}}
                style={{
                  width: '100%', padding: '.9rem',
                  background: state === 'done'
                    ? 'linear-gradient(135deg,#22c55e,#16a34a)'
                    : 'linear-gradient(135deg,#6c63ff,#7c3aed)',
                  border: 'none', borderRadius: 12, color: '#fff',
                  fontSize: '.95rem', fontWeight: 600, cursor: state === 'idle' ? 'pointer' : 'default',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.6rem',
                  boxShadow: '0 0 30px rgba(108,99,255,0.3)',
                  transition: 'background .4s',
                }}
              >
                {state === 'idle' && <><FiSend /> Send Message</>}
                {state === 'loading' && <><FiLoader style={{ animation: 'spin 1s linear infinite' }} /> Sending...</>}
                {state === 'done' && <><FiCheckCircle /> Message Sent!</>}
                <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media(max-width:860px){.contact-grid{grid-template-columns:1fr!important;gap:2.5rem!important}}
        @media(max-width:500px){.form-row{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  )
}
