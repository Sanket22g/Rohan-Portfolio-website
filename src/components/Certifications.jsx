import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FaAward } from 'react-icons/fa'

const certs = [
  {
    icon: <FaAward />,
    name: 'Data Analyst Certification',
    issuer: 'Fortune Cloud Technologies (2025)',
    detail: 'Covered SQL querying, Excel analytics, and Power BI dashboard development. Experienced with structured datasets, documentation, and report sharing in professional workflow.',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.12)',
  },
]

export default function Certifications() {
  const [ref, inView] = useInView()

  return (
    <section id="certifications" style={{ padding: '100px 5%', background: 'var(--bg)', position: 'relative', zIndex: 1 }}>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }}>
          <div className="section-label">Learning</div>
          <h2 className="section-title">Certifications & <span>Courses</span></h2>
          <p className="section-sub">Verified credentials demonstrating commitment to professional growth in data analytics.</p>
        </motion.div>

        {/* Certs Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '1.5rem' }}>
          {certs.map(({ icon, name, issuer, detail, color, bg }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: .55, delay: i * .1 + .3 }}
              whileHover={{ y: -5, borderColor: color }}
              style={{
                padding: '1.8rem',
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 'var(--r)', backdropFilter: 'blur(20px)',
                transition: 'border-color .3s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: bg, color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', flexShrink: 0,
                }}>
                  {icon}
                </div>
                <div>
                  <div style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '.25rem' }}>{name}</div>
                  <div style={{ fontSize: '.78rem', color, fontWeight: 600 }}>{issuer}</div>
                </div>
              </div>
              {detail && <p style={{ fontSize: '.83rem', color: 'var(--muted)', lineHeight: 1.7 }}>{detail}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
