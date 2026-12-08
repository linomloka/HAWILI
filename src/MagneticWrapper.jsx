import { useRef } from 'react'
import { Box } from '@mui/material'

export default function MagneticWrapper({ children, strength = 0.35 }) {
  const wrapperRef = useRef(null)
  const motionTargetRef = useRef(null)
  const coordinatesRef = useRef({ x: 0, y: 0 })

  const handleMouseMove = (event) => {
    const wrapper = wrapperRef.current
    const motionTarget = motionTargetRef.current
    if (!wrapper || !motionTarget) return

    const bounds = wrapper.getBoundingClientRect()
    const centerX = bounds.left + bounds.width / 2
    const centerY = bounds.top + bounds.height / 2
    const x = (event.clientX - centerX) * strength
    const y = (event.clientY - centerY) * strength

    // Keep pointer coordinates out of React state so mouse movement stays lightweight.
    coordinatesRef.current = { x, y }
    motionTarget.style.transform = `translate(${x}px, ${y}px)`
  }

  const handleMouseLeave = () => {
    coordinatesRef.current = { x: 0, y: 0 }
    if (motionTargetRef.current) {
      motionTargetRef.current.style.transform = 'translate(0px, 0px)'
    }
  }

  return (
    <Box
      ref={wrapperRef}
      component="span"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{ display: 'inline-flex' }}
    >
      <Box
        ref={motionTargetRef}
        sx={{
          display: 'inline-flex',
          transform: 'translate(0px, 0px)',
          transition: 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
          willChange: 'transform',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}