import { motion, useReducedMotion, useTransform } from 'framer-motion'

export default function ToothArtwork({ stageRef, scrollProgress, travel }) {
  const reduceMotion = useReducedMotion()
  const travelX = useTransform(scrollProgress, [0, 1], [0, travel.x])
  const travelY = useTransform(scrollProgress, [0, 1], [0, travel.y])
  const travelScale = useTransform(scrollProgress, [0, 1], [1, travel.scale])
  const toothScale = useTransform(scrollProgress, [0, 1], [travel.startScale, 1])

  return (
    <figure className="tooth-artwork">
      <div className="tooth-artwork__stage" ref={stageRef}>
        <motion.div
          className="tooth-artwork__travel"
          style={reduceMotion ? undefined : { x: travelX, y: travelY, scale: travelScale }}
        >
          <span className="tooth-artwork__pulse" aria-hidden="true" />
          <motion.div className="tooth-artwork__tooth-scale" style={reduceMotion ? undefined : { scale: toothScale }}>
            <motion.img
              className="tooth-artwork__image"
              src="/images/smilecare-tooth-cutout.png"
              alt="Photorealistic molar tooth cutout on a transparent background"
              fetchpriority="high"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 22 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { scale: 1.055, rotate: 2, transition: { duration: 0.35, delay: 0 } }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </motion.div>
      </div>
    </figure>
  )
}
