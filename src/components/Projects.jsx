import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'

const projects = [
  {
    emoji: '🏍️',
    title: 'Used Bike Market Analysis',
    desc: 'Scraped 10,000+ used bike listings using Requests and BeautifulSoup. Analysed pricing trends across 12+ cities, compared 15+ brands to identify depreciation patterns, and created 8+ visual charts to evaluate resale value and demand trends.',
    tags: [{ label: 'Python', color: '#3b82f6' }, { label: 'Pandas', color: '#a78bfa' }, { label: 'Web Scraping', color: '#ec4899' }],
    gradient: 'linear-gradient(135deg,rgba(59,130,246,0.3),rgba(167,139,250,0.2))',
    github: 'https://github.com/rohanpansare9699',
  },
  {
    emoji: '🗄️',
    title: 'Library Management Database',
    desc: 'Designed a normalised database with 6+ tables for books and transactions. Wrote 20+ SQL queries using joins and aggregations, generated monthly reports tracking 100+ records, and improved query response time via indexed schema.',
    tags: [{ label: 'SQL', color: '#f59e0b' }, { label: 'MySQL', color: '#fb923c' }, { label: 'ER Modeling', color: '#22d3ee' }],
    gradient: 'linear-gradient(135deg,rgba(245,158,11,0.3),rgba(34,211,238,0.2))',
    github: 'https://github.com/rohanpansare9699',
  },
  {
    emoji: '⚡',
    title: 'EV Sales Dashboard',
    desc: 'Built a Power BI dashboard tracking 5 key KPIs (revenue, units sold, region performance). Cleaned 5,000+ records with Power Query, created 10+ DAX measures for performance comparison, and reduced manual reporting time by ~60%.',
    tags: [{ label: 'Power BI', color: '#f97316' }, { label: 'DAX', color: '#a78bfa' }, { label: 'Power Query', color: '#22c55e' }],
    gradient: 'linear-gradient(135deg,rgba(249,115,22,0.3),rgba(167,139,250,0.2))',
    github: 'https://github.com/rohanpansare9699',
  },
  {
    emoji: '📊',
    title: 'Sales Performance Dashboard',
    desc: 'Built an Excel dashboard using Pivot Tables analysing 3,000+ sales records. Identified top 10 products and 5 high-performing regions, automated monthly report preparation, and reduced manual Excel work by ~50%.',
    tags: [{ label: 'Excel', color: '#22c55e' }, { label: 'Pivot Tables', color: '#34d399' }, { label: 'Data Analysis', color: '#22d3ee' }],
    gradient: 'linear-gradient(135deg,rgba(34,211,153,0.3),rgba(34,211,238,0.2))',
    github: 'https://github.com/rohanpansare9699',
  },
]

export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section id="projects" style={{ padding: '100px 5%', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }}>
          <div className="section-label">Portfolio</div>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <p className="section-sub">Real-world data analytics projects showcasing business impact and technical depth.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '1.8rem' }}>
          {projects.map(({ emoji, title, desc, tags, gradient, github }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: .65, delay: i * .13 }}
              whileHover={{ y: -10, boxShadow: '0 24px 70px rgba(108,99,255,0.25)' }}
              style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 20, overflow: 'hidden',
                backdropFilter: 'blur(20px)', display: 'flex', flexDirection: 'column',
                transition: 'border-color .3s',
              }}
            >
              {/* Project hero */}
              <div style={{
                height: 170, background: gradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '3.5rem', position: 'relative',
              }}>
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * .5 }}
                >
                  {emoji}
                </motion.span>
              </div>

              {/* Body */}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.9rem' }}>
                  {tags.map(t => (
                    <span key={t.label} style={{
                      padding: '.2rem .65rem', borderRadius: 20,
                      fontSize: '.7rem', fontWeight: 600,
                      background: t.color + '22', color: t.color,
                      border: `1px solid ${t.color}44`,
                    }}>{t.label}</span>
                  ))}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '.6rem' }}>{title}</div>
                <p style={{ fontSize: '.86rem', color: 'var(--muted)', lineHeight: 1.72, flex: 1 }}>{desc}</p>
                <div style={{ display: 'flex', gap: '1.2rem', marginTop: '1.2rem' }}>
                  <motion.a
                    href={github} target="_blank" rel="noreferrer"
                    whileHover={{ x: 3, color: '#a78bfa' }}
                    style={{ display: 'flex', alignItems: 'center', gap: '.35rem', fontSize: '.82rem', color: 'var(--a2)', fontWeight: 600 }}
                  >
                    <FiGithub /> View Code <FiArrowRight />
                  </motion.a>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '.35rem', fontSize: '.82rem', color: 'var(--muted)', opacity: .5 }}>
                    <FiExternalLink /> Coming Soon
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: .6, delay: .5 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <motion.a
            href="https://github.com/rohanpansare9699"
            target="_blank" rel="noreferrer"
            className="btn-outline"
            whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}
            style={{ display: 'inline-flex' }}
          >
            <FiGithub /> View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
