import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, HeartHandshake, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import SEO from '../components/common/SEO'
import Reveal from '../components/common/Reveal'
import SectionHeading from '../components/common/SectionHeading'
import ButtonLink from '../components/common/ButtonLink'
import TreatmentCard from '../components/common/TreatmentCard'
import FaqAccordion from '../components/common/FaqAccordion'
import FinalCTA from '../components/common/FinalCTA'
import ClinicGallery from '../components/common/ClinicGallery'
import ToothArtwork from '../components/common/ToothArtwork'
import { clinic, whyChooseUs } from '../data/clinicData'
import { images } from '../data/images'
import { treatments } from '../data/treatments'
import { testimonials } from '../data/testimonials'
import { doctors } from '../data/doctors'
import { trackClinicEvent } from '../utils/analytics'

const homeFaqs = [
  { question: 'How do I enquire about an appointment?', answer: 'Use the enquiry form or the call and WhatsApp options on our contact page. Confirm contact details with the clinic before relying on them. An enquiry is not an appointment confirmation.' },
  { question: 'Which treatments are available at the clinic?', answer: 'The treatments shown on this site are provisional examples and must be confirmed by the clinic. Please ask the team about current services.' },
  { question: 'Can I get advice about a dental concern online?', answer: 'This website cannot diagnose or provide individual treatment advice. A dental professional can assess your situation during a consultation.' },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef(null)
  const toothStageRef = useRef(null)
  const welcomeImageRef = useRef(null)
  const [toothTravel, setToothTravel] = useState({ start: 0, end: 1, x: 0, y: 0, startScale: 1, scale: 1 })
  const { scrollY } = useScroll()
  const scrollProgress = useTransform(scrollY, [toothTravel.start, toothTravel.end], [0, 1])
  const travelProgress = useTransform(scrollProgress, (progress) => 1 - (1 - progress) ** 1.5)
  const welcomePhotoOpacity = useTransform(scrollProgress, [0, 0.76, 1], [1, 1, 0])

  useEffect(() => {
    const measureTravel = () => {
      const hero = heroRef.current
      const stage = toothStageRef.current
      const welcomeImage = welcomeImageRef.current
      if (!hero || !stage || !welcomeImage) return

      const heroRect = hero.getBoundingClientRect()
      const stageRect = stage.getBoundingClientRect()
      const welcomeRect = welcomeImage.getBoundingClientRect()
      const sourceCenterX = stageRect.left + stageRect.width / 2
      const sourceCenterY = stageRect.top + stageRect.height / 2
      const targetCenterX = welcomeRect.left + welcomeRect.width / 2
      const targetCenterY = welcomeRect.top + welcomeRect.height / 2
      const scale = Math.min(welcomeRect.width / stageRect.width, welcomeRect.height / stageRect.height, 1) * 0.98
      const start = heroRect.top + window.scrollY
      const destinationTop = welcomeRect.top + window.scrollY
      const distance = destinationTop - start
      const mobileLead = window.innerWidth <= 700
        ? Math.min(window.innerHeight * 0.42, distance * 0.45)
        : 0

      setToothTravel({
        start,
        end: destinationTop - mobileLead,
        x: targetCenterX - sourceCenterX,
        y: targetCenterY - sourceCenterY,
        startScale: window.innerWidth <= 700 ? 1.14 : 1,
        scale,
      })
    }

    measureTravel()
    window.addEventListener('resize', measureTravel)
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measureTravel)
    if (resizeObserver) {
      resizeObserver.observe(heroRef.current)
      resizeObserver.observe(toothStageRef.current)
      resizeObserver.observe(welcomeImageRef.current)
    }

    return () => {
      window.removeEventListener('resize', measureTravel)
      resizeObserver?.disconnect()
    }
  }, [])

  return (
    <>
      <SEO
        title="Smilecare Dental Clinic in Punkunnam, Thrissur | Dental Care"
        description="Discover Smilecare Dental Clinic in Punkunnam, Thrissur. Explore dental care services and contact our clinic to enquire about appointments."
        path="/"
        image={images.hero.src}
      />
      <section className="home-hero" id="home-hero" ref={heroRef}>
        <div className="home-hero__content">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-kicker"><span /> SMILECARE DENTAL CLINIC · PUNKUNNAM, THRISSUR</span>
            <motion.h1
              initial={reduceMotion ? false : 'hidden'}
              animate={reduceMotion ? undefined : 'visible'}
              variants={{ visible: { transition: { staggerChildren: 0.13, delayChildren: 0.08 } } }}
            >
              <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}>A brighter smile</motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}>starts with <em>better care.</em></motion.span>
            </motion.h1>
            <motion.p initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.38, duration: 0.5 }}>
              Personalised dental care designed around your comfort and confidence.
            </motion.p>
            <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.5 }}>
              <ButtonLink to="/contact-us#appointment" variant="primary" analyticsEvent="appointment_cta_click">Book an Appointment</ButtonLink>
              <Link className="hero-text-link" to="/treatments" onClick={() => trackClinicEvent('treatment_link_click', { location: 'home_hero' })}>Explore Treatments <ArrowRight size={16} /></Link>
            </motion.div>
          </motion.div>
          <a className="hero-scroll" href="#welcome"><span>Scroll to discover</span><ArrowDown size={16} /></a>
        </div>
        <ToothArtwork stageRef={toothStageRef} scrollProgress={travelProgress} travel={toothTravel} />
      </section>

      <section className="welcome-section section-pad" id="welcome">
        <div className="container welcome-grid">
          <motion.div
            ref={welcomeImageRef}
            className="welcome-image"
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            whileInView={reduceMotion ? undefined : { opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img src={images.consultation.src} alt={images.consultation.alt} loading="lazy" style={reduceMotion ? undefined : { opacity: welcomePhotoOpacity }} />
            <motion.div className="image-note" style={reduceMotion ? undefined : { opacity: welcomePhotoOpacity }}>
              <Sparkles size={16} /><span>Care begins with<br />a conversation</span>
            </motion.div>
          </motion.div>
          <Reveal className="welcome-copy">
            <span className="eyebrow">WELCOME TO SMILECARE</span>
            <h2>A little more care<br />in every detail.</h2>
            <p className="lead">Your dental visit should feel like a conversation, not a checklist.</p>
            <p>At Smilecare Dental Clinic, we want every patient to feel heard, informed and comfortable asking questions. Our team is here to help you understand your options and take the next step at your own pace.</p>
            <ButtonLink to="/about-us" variant="text">A little about us</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="treatments-section section-pad section-soft">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="CARE, CONSIDERED" title="Explore what we can help with" text="These are examples of dental services for discussion. Please confirm availability and suitability with the clinic." />
            <Link className="text-link section-topline__link" to="/treatments" onClick={() => trackClinicEvent('treatment_link_click', { location: 'home_featured_treatments' })}>View all treatments <ArrowUpRight size={15} /></Link>
          </div>
          <div className="treatment-grid treatment-grid--featured">
            {treatments.slice(0, 3).map((treatment, index) => (
              <Reveal key={treatment.id} delay={index * 0.08}><TreatmentCard treatment={treatment} compact /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section section-pad">
        <div className="container approach-grid">
          <div>
            <Reveal>
              <SectionHeading eyebrow="WHY SMILECARE" title="Good care begins with feeling understood." text="A steady, thoughtful experience can make it easier to take care of your oral health." />
            </Reveal>
            <div className="approach-points">
              {whyChooseUs.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.07}>
                  <div className="approach-point">
                    <span className="approach-point__icon">{[<HeartHandshake key="h" />, <ShieldCheck key="s" />, <Stethoscope key="t" />][index]}</span>
                    <div><h3>{item.title}</h3><p>{item.text}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="approach-visual" clipReveal>
            <img src={images.equipment.src} alt={images.equipment.alt} loading="lazy" />
            <div className="approach-visual__caption"><span>At your pace</span><p>Clear answers. Considered care.</p></div>
          </Reveal>
        </div>
      </section>

      <section className="doctor-preview section-pad section-lavender">
        <div className="container doctor-preview__grid">
          <Reveal className="doctor-preview__photo" clipReveal><img src={doctors[0].image} alt={doctors[0].alt} loading="lazy" /><span className="photo-caption">Illustrative profile image · replace with approved portrait</span></Reveal>
          <Reveal className="doctor-preview__copy">
            <span className="eyebrow">THE PEOPLE BEHIND YOUR CARE</span>
            <h2>Meet the team<br />at Smilecare.</h2>
            <p>We’ll introduce our clinicians here once verified profile details and photographs are ready. Until then, we’d love to hear what matters to you.</p>
            <ButtonLink to="/about-us" variant="text">Meet our team</ButtonLink>
            <p className="small-note">Clinician names, qualifications and experience are intentionally not invented.</p>
          </Reveal>
        </div>
      </section>

      <section className="clinic-section section-pad">
        <div className="container clinic-grid">
          <Reveal className="clinic-copy">
            <span className="eyebrow">A PLACE TO FEEL AT EASE</span>
            <h2>Room to focus<br />on what matters.</h2>
            <p>We’re preparing a closer look at the clinic’s facilities and equipment. Contact us for verified details about accessibility, amenities and your visit.</p>
            <div className="clinic-facts">
              <div><span>LOCATION</span><p>{clinic.location}</p></div>
              <div><span>OPENING HOURS</span><p>{clinic.hours}</p></div>
            </div>
            <ButtonLink to="/contact-us" variant="text">Plan your visit</ButtonLink>
          </Reveal>
          <Reveal className="clinic-photo" clipReveal>
            <img src={images.reception.src} alt={images.reception.alt} loading="lazy" />
            <span className="photo-caption">Illustrative clinic photo · replace with approved image</span>
          </Reveal>
        </div>
      </section>

      <ClinicGallery />

      <section className="testimonial-section section-pad section-dark">
        <div className="container testimonial-inner">
          <Reveal><span className="eyebrow eyebrow--light">KIND WORDS, WHEN THEY’RE READY</span></Reveal>
          <Reveal><div className="quote-mark">“</div><blockquote>{testimonials[0].quote}</blockquote><p className="testimonial-attribution">{testimonials[0].attribution}</p></Reveal>
          <p className="small-note small-note--light">Patient stories will be published only with permission. This is placeholder content.</p>
        </div>
      </section>

      <section className="journal-section section-pad">
        <div className="container">
          <div className="section-topline">
            <SectionHeading eyebrow="A LITTLE KNOWLEDGE GOES A LONG WAY" title="Notes for a healthier smile" text="Helpful, clinic-reviewed guidance will live here. These topics are placeholders until reviewed by the dental team." />
            <Link className="text-link section-topline__link" to="/treatments" onClick={() => trackClinicEvent('treatment_link_click', { location: 'home_journal' })}>Browse treatments <ArrowUpRight size={15} /></Link>
          </div>
          <div className="journal-grid">
            {[
              { no: '01', category: 'ORAL HEALTH', title: 'What to ask at your first dental visit', image: images.family },
              { no: '02', category: 'EVERYDAY CARE', title: 'Building a brushing routine that works for you', image: images.smile },
              { no: '03', category: 'YOUR VISIT', title: 'How to share your concerns with your dentist', image: images.consultation },
            ].map((article, index) => (
              <Reveal key={article.no} delay={index * 0.06}>
                <Link className="journal-card" to="/contact-us">
                  <div className="journal-card__image"><img src={article.image.src} alt={article.image.alt} loading="lazy" /></div>
                  <span>{article.category} <span>· {article.no}</span></span>
                  <h3>{article.title}</h3>
                  <span className="text-link">Coming soon <ArrowUpRight size={14} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section section-pad section-soft">
        <div className="container faq-grid">
          <Reveal><SectionHeading eyebrow="GOOD TO KNOW" title="A few helpful answers." text="Still have questions? Get in touch and the team can point you in the right direction." /><ButtonLink to="/contact-us" variant="text">Ask the clinic</ButtonLink></Reveal>
          <Reveal><FaqAccordion items={homeFaqs} /></Reveal>
        </div>
      </section>

      <section className="location-band">
        <div className="container location-band__inner">
          <div><span className="eyebrow">FIND SMILECARE</span><h2>Here for Thrissur.</h2><p>{clinic.address}</p></div>
          <div className="location-band__actions"><ButtonLink to="/contact-us" variant="outline-light">Contact the clinic</ButtonLink><a className="text-link text-link--light" href={clinic.mapDirectionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></div>
        </div>
      </section>

      <div className="container"><FinalCTA /></div>
    </>
  )
}
