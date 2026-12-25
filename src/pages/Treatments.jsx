import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Reveal from '../components/common/Reveal'
import FinalCTA from '../components/common/FinalCTA'
import { treatments } from '../data/treatments'
import { images } from '../data/images'
import { trackClinicEvent } from '../utils/analytics'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Treatments', to: '/treatments' }]

export default function Treatments() {
  const [active, setActive] = useState('all')
  const reduceMotion = useReducedMotion()

  return (
    <>
      <SEO title="Dental Treatments | Smilecare Dental Clinic, Thrissur" description="Explore provisional dental treatment information from Smilecare Dental Clinic in Thrissur. Confirm service availability and suitability with the clinic." path="/treatments" breadcrumbs={crumbs} image={images.care.src} />
      <PageHero eyebrow="THOUGHTFUL DENTAL CARE" title={<>Options for care,<br /><em>explained clearly.</em></>} text="Explore common dental topics and learn what questions you may want to ask. All services listed are provisional until confirmed by the clinic." image={images.care} />
      <Breadcrumbs items={crumbs} />
      <section className="treatments-intro section-pad">
        <div className="container treatments-intro__inner"><span className="eyebrow">START WITH WHAT MATTERS TO YOU</span><h2>Every treatment begins<br />with an individual assessment.</h2><p>The information below is general and not a diagnosis or treatment recommendation. A dental professional can discuss your concerns, options and next steps with you.</p></div>
      </section>
      {/* <section className="treatment-directory section-pad section-soft">
        <div className="container">
          <div className="treatment-filter" aria-label="Filter treatments">
            <span>Browse topics</span>
            <button type="button" className={active === 'all' ? 'is-active' : ''} onClick={() => setActive('all')}>All topics <small>12</small></button>
            <button type="button" className={active === 'restorative' ? 'is-active' : ''} onClick={() => setActive('restorative')}>Restorative</button>
            <button type="button" className={active === 'preventive' ? 'is-active' : ''} onClick={() => setActive('preventive')}>Preventive</button>
            <button type="button" className={active === 'cosmetic' ? 'is-active' : ''} onClick={() => setActive('cosmetic')}>Cosmetic & alignment</button>
          </div>
          <div className="treatment-detail-list">
            {treatments.map((treatment, index) => (
              <TreatmentDetail key={treatment.id} treatment={treatment} index={index} visible={active === 'all' || treatmentCategory(treatment.id) === active} reduceMotion={reduceMotion} />
            ))}
          </div>
        </div>
      </section> */}
      <section className="treatment-disclaimer section-pad">
        <div className="container treatment-disclaimer__inner"><span className="eyebrow">A NOTE ON THIS PAGE</span><p>Treatment availability has not yet been confirmed. No outcomes, prices or eligibility are promised here. Please contact Smilecare to ask about current services and arrange a professional assessment.</p><Link className="text-link" to="/contact-us">Talk with the clinic <ArrowUpRight size={15} /></Link></div>
      </section>
      <div className="container"><FinalCTA /></div>
    </>
  )
}

function TreatmentDetail({ treatment, index, visible, reduceMotion }) {
  const [expanded, setExpanded] = useState(index === 0)
  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.article
          id={treatment.id}
          className="treatment-detail"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.26 }}
        >
          <div className="treatment-detail__visual"><img src={treatment.image.src} alt={treatment.image.alt} loading="lazy" /><span>PROVISIONAL SERVICE</span></div>
          <div className="treatment-detail__content">
            <div className="treatment-detail__header"><div><span className="eyebrow">DENTAL CARE / {String(index + 1).padStart(2, '0')}</span><h2>{treatment.name}</h2></div><span className="provisional-tag">To be confirmed</span></div>
            <p className="treatment-detail__summary">{treatment.summary}</p>
            <p><strong>When it may be discussed</strong><br />{treatment.problem}</p>
            <div className={`treatment-detail__more${expanded ? ' is-expanded' : ''}`}>
              <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>What might a consultation cover? <ChevronDown size={16} /></button>
              {expanded && (
                <div className="treatment-detail__answer">
                  <p>{treatment.detail}</p>
                  {treatment.faqs.map((faq) => (
                    <div className="treatment-faq" key={faq.question}>
                      <h3>{faq.question}</h3>
                      <p>{faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Link className="text-link" to="/contact-us#appointment" onClick={() => trackClinicEvent('treatment_link_click', { treatment_id: treatment.id })}>Enquire about this topic <ArrowRight size={15} /></Link>
          </div>
        </motion.article>
      )}
    </AnimatePresence>
  )
}

function treatmentCategory(id) {
  if (['cleaning'].includes(id)) return 'preventive'
  if (['whitening', 'braces', 'aligners', 'cosmetic'].includes(id)) return 'cosmetic'
  return 'restorative'
}
