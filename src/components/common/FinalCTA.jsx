import { Sparkles } from 'lucide-react'
import ButtonLink from './ButtonLink'

export default function FinalCTA() {
  return (
    <section className="final-cta container">
      <div className="final-cta__ornament"><Sparkles size={20} /></div>
      <div>
        <span className="eyebrow eyebrow--light">Your next step</span>
        <h2>Let’s start with a conversation.</h2>
        <p>Share what brings you here. The clinic team can help you understand the next step.</p>
      </div>
      <ButtonLink to="/contact-us#appointment" variant="cream" analyticsEvent="appointment_cta_click">Book an Appointment</ButtonLink>
    </section>
  )
}
