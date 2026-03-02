import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiCalendar, FiBook, FiStar } from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'

const edu = [
  {
    year: '2022 — 2025',
    degree: 'Bachelor of Science in Computer Science',
    school: 'Savitribai Phule Pune University, Pune',
    score: 'Coursework: Database Systems, Statistics, Machine Learning, Data Analytics',
  },
]

export default function Education() {
  const [ref, inView] = useInView()

  return (
    <section id="education" style={{ padding: '100px 5%', background: 'var(--bg)', position: 'relative', zIndex: 1 }}>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }}>
          <div className="section-label">Background</div>
          <h2 className="section-title">My <span>Education</span></h2>
          <p className="section-sub">Building a strong academic foundation that supports data-driven thinking and problem solving.</p>
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: '2.5rem' }}>
          {/* Timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: .3 }}
            style={{
              position: 'absolute', left: 0, top: 12, bottom: 12,
              width: 2,
              background: 'linear-gradient(180deg, #6c63ff, #22d3ee)',
              borderRadius: 2,
              transformOrigin: 'top',
            }}
          />

          {edu.map(({ year, degree, school, score }, i) => (
            <motion.div
              key={degree}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: .6, delay: i * .2 + .3 }}
              whileHover={{ x: 6, borderColor: 'var(--a2)' }}
              style={{
                position: 'relative', marginBottom: '2rem',
                padding: '1.8rem', background: 'var(--card)',
                border: '1px solid var(--border)', borderRadius: 'var(--r)',
                backdropFilter: 'blur(20px)', transition: 'border-color .3s',
              }}
            >
              {/* Dot */}
              <motion.div
                animate={{ boxShadow: ['0 0 8px #6c63ff', '0 0 18px #6c63ff', '0 0 8px #6c63ff'] }}
                transition={{ duration: 2, repeat: Infinity, delay: i }}
                style={{
                  position: 'absolute',
                  left: '-2.55rem',
                  top: '1.8rem',
                  width: 14, height: 14, borderRadius: '50%',
                  background: '#6c63ff', border: '2px solid var(--bg)',
                  transform: 'translateX(-50%)',
                }}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', color: 'var(--a2)', fontSize: '.75rem', fontFamily: 'var(--mono)', marginBottom: '.5rem' }}>
                <FiCalendar /> {year}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '.4rem' }}>
                <HiOutlineAcademicCap style={{ fontSize: '1.3rem', color: 'var(--accent)' }} />
                <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>{degree}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', color: 'var(--muted)', fontSize: '.88rem', marginBottom: '.8rem' }}>
                <FiBook /> {school}
              </div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '.4rem',
                padding: '.3rem .85rem',
                background: 'rgba(34,211,238,0.1)', border: '1px solid rgba(34,211,238,0.25)',
                borderRadius: 20, fontSize: '.78rem', color: 'var(--teal)',
              }}>
                <FiStar /> {score}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
