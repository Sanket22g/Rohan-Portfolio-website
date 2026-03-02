import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { SiPython, SiMysql, SiTableau, SiGithub } from 'react-icons/si'
import { FiDatabase, FiBarChart2, FiGrid } from 'react-icons/fi'

const categories = [
  {
    icon: <SiPython />, label: 'Programming', color: '#6c63ff',
    bg: 'rgba(108,99,255,0.15)',
    skills: [
      { name: 'Python (Pandas, NumPy, Matplotlib, Seaborn)', pct: 85 },
      { name: 'SQL (Joins, Subqueries, Aggregate Functions)', pct: 88 },
      { name: 'MySQL', pct: 82 },
    ],
  },
  {
    icon: <FiBarChart2 />, label: 'Visualisation', color: '#22d3ee',
    bg: 'rgba(34,211,238,0.12)',
    skills: [
      { name: 'Power BI (DAX, Data Modeling, Power Query)', pct: 90 },
      { name: 'Tableau', pct: 78 },
      { name: 'Matplotlib / Seaborn', pct: 82 },
    ],
  },
  {
    icon: <FiGrid />, label: 'Tools & Analytics', color: '#ec4899',
    bg: 'rgba(236,72,153,0.12)',
    skills: [
      { name: 'Microsoft Excel (Pivot Tables, VLOOKUP, XLOOKUP)', pct: 92 },
      { name: 'Data Cleaning / EDA', pct: 88 },
      { name: 'KPI Reporting & Automation', pct: 82 },
    ],
  },
]

const tools = [
  { icon: <SiPython />, label: 'Python', color: '#3b82f6' },
  { icon: <FiDatabase />, label: 'SQL', color: '#f59e0b' },
  { icon: <FiBarChart2 />, label: 'Power BI', color: '#f97316' },
  { icon: <SiTableau />, label: 'Tableau', color: '#22d3ee' },
  { icon: <FiGrid />, label: 'Excel', color: '#22c55e' },
  { icon: <FiGrid />, label: 'Pandas', color: '#ec4899' },
  { icon: <FiGrid />, label: 'NumPy', color: '#38bdf8' },
  { icon: <SiMysql />, label: 'MySQL', color: '#fb923c' },
  { icon: <SiGithub />, label: 'GitHub', color: '#94a3b8' },
  { icon: <FiDatabase />, label: 'Data Cleaning & EDA', color: '#a78bfa' },
]

function SkillBar({ name, pct, color, inView }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.4rem' }}>
        <span style={{ fontSize: '.84rem', color: 'var(--text)' }}>{name}</span>
        <span style={{ fontSize: '.78rem', color, fontFamily: 'var(--mono)' }}>{pct}%</span>
      </div>
      <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 10, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: .3 }}
          style={{
            height: '100%', borderRadius: 10,
            background: `linear-gradient(90deg, #6c63ff, ${color})`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" style={{ padding: '100px 5%', background: 'var(--bg)', position: 'relative', zIndex: 1 }}>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }}>
          <div className="section-label">Technical Skills</div>
          <h2 className="section-title">My <span>Expertise</span></h2>
          <p className="section-sub">A versatile toolkit covering the full data analytics lifecycle — from wrangling to storytelling.</p>
        </motion.div>

        {/* Skill categories */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {categories.map(({ icon, label, color, bg, skills }, ci) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: .6, delay: ci * .12 }}
              whileHover={{ y: -6, boxShadow: `0 20px 60px rgba(0,0,0,0.3), 0 0 30px ${color}22` }}
              style={{
                padding: '1.8rem', borderRadius: 'var(--r)',
                background: 'var(--card)', border: '1px solid var(--border)',
                backdropFilter: 'blur(20px)', transition: 'border-color .3s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '.8rem', marginBottom: '1.5rem' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: bg, color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem',
                }}>
                  {icon}
                </div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{label}</div>
              </div>
              {skills.map(s => (
                <SkillBar key={s.name} {...s} color={color} inView={inView} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tools Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: .6, delay: .4 }}
        >
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '1rem' }}>Tech Stack</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.8rem' }}>
            {tools.map(({ icon, label, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: .8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: .4, delay: i * .05 + .5 }}
                whileHover={{ y: -3, borderColor: color, color }}
                style={{
                  padding: '.55rem 1.1rem',
                  border: '1px solid var(--border)', borderRadius: '50px',
                  display: 'flex', alignItems: 'center', gap: '.5rem',
                  background: 'rgba(15,31,58,0.5)', backdropFilter: 'blur(10px)',
                  fontSize: '.84rem', color: 'var(--muted)', cursor: 'default',
                  transition: 'all .3s',
                }}
              >
                <span style={{ color, fontSize: '1rem' }}>{icon}</span>
                {label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
