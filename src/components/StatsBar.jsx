import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  { num: 7, suffix: '+', label: 'Technologies Mastered' },
  { num: 4, suffix: '+', label: 'Projects Completed' },
  { num: 1, suffix: '', label: 'Certification Earned' },
  { num: 100, suffix: '%', label: 'Problem Solver' },
]

function Counter({ target, suffix, active }) {
  const [val, setVal] = useState(0)
  const started = useRef(false)
  useEffect(() => {
    if (!active || started.current) return
    started.current = true
    let start = 0
    const step = target / 60
    const t = setInterval(() => {
      start = Math.min(start + step, target)
      setVal(Math.floor(start))
      if (start >= target) clearInterval(t)
    }, 18)
  }, [active])
  return <>{val}{suffix}</>
}

export default function StatsBar() {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} style={{
      position: 'relative', zIndex: 1,
      padding: '3.5rem 5%',
      background: 'var(--bg3)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1000, margin: 'auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
        {stats.map(({ num, suffix, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: .6, delay: i * .1 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{
              fontSize: '2.6rem', fontWeight: 900,
              background: 'linear-gradient(135deg, var(--a2), var(--teal))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              lineHeight: 1, marginBottom: '.3rem',
            }}>
              <Counter target={num} suffix={suffix} active={inView} />
            </div>
            <div style={{ fontSize: '.83rem', color: 'var(--muted)' }}>{label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
