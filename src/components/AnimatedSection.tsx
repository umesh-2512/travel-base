import { motion, useAnimation } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

type AnimatedSectionProps = {
  children: ReactNode
  className?: string
  once?: boolean
}

const variants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const AnimatedSection = ({ children, className = '', once = true }: AnimatedSectionProps) => {
  const controls = useAnimation()
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: once })

  useEffect(() => {
    if (inView) controls.start('visible')
  }, [controls, inView])

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
    >
      {children}
    </motion.section>
  )
}

export default AnimatedSection

