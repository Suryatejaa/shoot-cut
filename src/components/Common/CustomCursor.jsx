import React, { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const [cursorText, setCursorText] = useState('')

  const springX = useSpring(0, { stiffness: 500, damping: 30 })
  const springY = useSpring(0, { stiffness: 500, damping: 30 })

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    setIsTouchDevice(isTouch)
    if (isTouch) return

    const handleMouseMove = (e) => {
      springX.set(e.clientX - 10)
      springY.set(e.clientY - 10)
    }

    const handleMouseOver = (e) => {
      const target = e.target.closest('.interactive') || e.target
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.classList.contains('interactive')) {
        setIsHovering(true)
        setCursorText(target.getAttribute('data-cursor') || '')
      } else {
        setIsHovering(false)
        setCursorText('')
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [springX, springY])

  if (isTouchDevice) return null

  return (
    <motion.div
      className="cursor"
      style={{
        x: springX,
        y: springY,
        scale: isHovering ? 4 : 1,
        backgroundColor: isHovering ? 'white' : 'white',
        mixBlendMode: isHovering ? 'normal' : 'difference',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {isHovering && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ fontSize: '4px', color: 'black', fontWeight: 900, textTransform: 'uppercase' }}
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  )
}

export default CustomCursor
