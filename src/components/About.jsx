import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiMapPin, FiMail, FiBook, FiBriefcase } from 'react-icons/fi'
import { HiOutlineChartBar, HiOutlineDatabase } from 'react-icons/hi'
import { RiBarChartBoxLine, RiBrainLine } from 'react-icons/ri'

const hl = [
  { icon: <HiOutlineChartBar />, title: 'Data Analysis', desc: 'Deep-dive EDA with Python, Pandas, and SQL to uncover hidden patterns.', color: 'var(--a2)' },
  { icon: <RiBarChartBoxLine />, title: 'Visualization', desc: 'Interactive dashboards in Power BI, Tableau, and Matplotlib.', color: 'var(--teal)' },
  { icon: <HiOutlineDatabase />, title: 'Database Design', desc: 'Optimised SQL queries and clean relational database management.', color: 'var(--pink)' },
  { icon: <RiBrainLine />, title: 'ML Fundamentals', desc: 'Predictive models and classification using Scikit-learn.', color: 'var(--green)' },
]

const info = [
  { icon: <FiMapPin />, label: 'Location', value: 'Pune, Maharashtra, India' },
  { icon: <FiMail />,   label: 'Email',    value: 'rohan.v.pansare@gmail.com', href: 'mailto:rohan.v.pansare@gmail.com' },
  { icon: <FiBook />,   label: 'Education', value: 'BSc Computer Science, SPPU' },
  { icon: <FiBriefcase />, label: 'Status', value: '✓ Open to Work', green: true },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" style={{ padding: '100px 5%', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div className="container" ref={ref}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="about-grid">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: .7 }}
          >
            <div className="section-label">Who I Am</div>
            <h2 className="section-title">Turning Data into <span>Decisions</span></h2>
            <div style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '.96rem' }}>
              <p style={{ marginBottom: '1rem' }}>
                I'm <strong style={{ color: 'var(--text)' }}>Rohan Pansare</strong>, a Data Analyst from Pune with practical experience in
                SQL, Excel, Power BI, and Python to analyze datasets and generate business insights.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                Proficient in writing <strong style={{ color: 'var(--text)' }}>optimised SQL queries</strong>, performing exploratory data analysis (EDA),
                and building interactive dashboards to monitor KPIs and performance trends.
              </p>
              <p>Experienced in data cleaning, transformation, and reporting automation to support data-driven decision-making and improve operational efficiency.</p>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
              {info.map(({ icon, label, value, href, green }) => (
                <motion.div key={label} whileHover={{ x: 4 }} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: 'rgba(108,99,255,0.12)', border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--a2)', fontSize: '.9rem', flexShrink: 0,
                  }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>{label}</div>
                    <div style={{ fontSize: '.9rem', fontWeight: 500, color: green ? 'var(--green)' : 'var(--text)' }}>
                      {href ? <a href={href}>{value}</a> : value}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: .7, delay: .15 }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {hl.map(({ icon, title, desc, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: .5, delay: i * .1 + .3 }}
                  whileHover={{ y: -6, borderColor: color }}
                  style={{
                    padding: '1.5rem',
                    background: 'rgba(108,99,255,0.07)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--r)',
                    cursor: 'default',
                    transition: 'border-color .3s',
                  }}
                >
                  <div style={{ fontSize: '1.6rem', color, marginBottom: '.6rem' }}>{icon}</div>
                  <h4 style={{ fontSize: '.95rem', fontWeight: 700, marginBottom: '.35rem' }}>{title}</h4>
                  <p style={{ fontSize: '.8rem', color: 'var(--muted)', lineHeight: 1.65 }}>{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.about-grid{grid-template-columns:1fr!important;gap:3rem!important}}`}</style>
    </section>
  )
}
