import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, className = '', delay = 0, once = true, clipReveal = false }) {
  const shouldReduceMotion = useReducedMotion()
  const hidden = clipReveal ? { opacity: 0, clipPath: 'inset(0 0 100% 0)' } : { opacity: 0, y: 18 }
  const visible = clipReveal ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' } : { opacity: 1, y: 0 }
  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : hidden}
      whileInView={shouldReduceMotion ? undefined : visible}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
