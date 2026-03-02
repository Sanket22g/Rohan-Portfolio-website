import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ x: -200, y: -200 })
  const ring    = useRef({ x: -200, y: -200 })
  const raf     = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }

    const onDown = () => setClicked(true)
    const onUp   = () => setClicked(false)

    /* track hoverable elements */
    const onOver = (e) => {
      if (e.target.closest('a, button, [data-cursor]')) setHovered(true)
    }
    const onOut  = (e) => {
      if (e.target.closest('a, button, [data-cursor]')) setHovered(false)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup',   onUp)
    document.addEventListener('mouseover',  onOver)
    document.addEventListener('mouseout',   onOut)

    /* animate trailing ring via rAF */
    const lerp = (a, b, t) => a + (b - a) * t
    const loop = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.12)
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.12)
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ring.current.x}px, ${ring.current.y}px)`
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup',   onUp)
      document.removeEventListener('mouseover',  onOver)
      document.removeEventListener('mouseout',   onOut)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      {/* inner sharp dot */}
      <div
        ref={dotRef}
        style={{
          position:      'fixed',
          top:           0,
          left:          0,
          width:         clicked ? '6px' : '8px',
          height:        clicked ? '6px' : '8px',
          background:    'var(--accent)',
          borderRadius:  '50%',
          pointerEvents: 'none',
          zIndex:        99999,
          marginLeft:    clicked ? '-3px' : '-4px',
          marginTop:     clicked ? '-3px' : '-4px',
          boxShadow:     '0 0 8px var(--accent), 0 0 16px var(--accent)',
          transition:    'width 0.15s, height 0.15s, margin 0.15s, background 0.2s',
          willChange:    'transform',
        }}
      />

      {/* trailing outer ring */}
      <div
        ref={ringRef}
        style={{
          position:      'fixed',
          top:           0,
          left:          0,
          width:         hovered ? '48px' : clicked ? '20px' : '36px',
          height:        hovered ? '48px' : clicked ? '20px' : '36px',
          border:        `2px solid ${hovered ? 'var(--teal)' : 'var(--accent)'}`,
          borderRadius:  '50%',
          pointerEvents: 'none',
          zIndex:        99998,
          marginLeft:    hovered ? '-24px' : clicked ? '-10px' : '-18px',
          marginTop:     hovered ? '-24px' : clicked ? '-10px' : '-18px',
          opacity:       hovered ? 0.85 : 0.55,
          boxShadow:     hovered
            ? '0 0 16px var(--teal), inset 0 0 8px rgba(34,211,238,0.15)'
            : '0 0 10px rgba(108,99,255,0.4)',
          transition:    'width 0.3s cubic-bezier(.23,1,.32,1), height 0.3s cubic-bezier(.23,1,.32,1), margin 0.3s cubic-bezier(.23,1,.32,1), border-color 0.3s, box-shadow 0.3s, opacity 0.3s',
          willChange:    'transform',
          backdropFilter: hovered ? 'blur(1px)' : 'none',
        }}
      />
    </>
  )
}
