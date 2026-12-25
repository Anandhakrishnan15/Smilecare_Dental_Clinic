import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../../data/images'

export default function PageHero({ eyebrow, title, text, image = images.reception, className = '' }) {
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className={`page-hero ${className}`}>
      <div className="page-hero__copy">
        <span className="eyebrow">{eyebrow}</span>
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >{title}</motion.h1>
        <p>{text}</p>
      </div>
      <div className="page-hero__image-wrap">
        <img src={image.src} alt={image.alt} fetchpriority="high" />
      </div>
    </section>
  )
}
