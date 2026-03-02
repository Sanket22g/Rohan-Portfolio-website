import { useCallback } from 'react'
import Particles from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function ParticlesBg() {
  const init = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  return (
    <Particles
      id="tsparticles"
      init={init}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      options={{
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          number: { value: 70, density: { enable: true, area: 900 } },
          color: { value: ['#6c63ff', '#22d3ee', '#a78bfa'] },
          links: {
            enable: true,
            distance: 140,
            color: '#6c63ff',
            opacity: 0.18,
            width: 0.8,
          },
          move: {
            enable: true,
            speed: 0.6,
            direction: 'none',
            random: true,
            outModes: { default: 'bounce' },
          },
          opacity: { value: { min: 0.3, max: 0.7 } },
          size: { value: { min: 1, max: 2.5 } },
        },
        detectRetina: true,
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'grab' },
          },
          modes: {
            grab: { distance: 150, links: { opacity: 0.4 } },
          },
        },
      }}
    />
  )
}
