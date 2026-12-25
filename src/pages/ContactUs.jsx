import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Breadcrumbs from '../components/common/Breadcrumbs'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import FaqAccordion from '../components/common/FaqAccordion'
import AppointmentForm from '../components/forms/AppointmentForm'
import { clinic } from '../data/clinicData'
import { images } from '../data/images'
import { trackClinicEvent } from '../utils/analytics'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Contact', to: '/contact-us' }]
const contactFaqs = [
  { question: 'Does submitting the form confirm an appointment?', answer: 'No. The form is an enquiry only. The clinic must contact you separately to discuss and confirm availability.' },
  { question: 'How can I reach the clinic if the form is unavailable?', answer: 'Call or message using the contact options shown on this page. The clinic should confirm these details before you rely on them.' },
  { question: 'Can I visit without contacting the clinic first?', answer: 'Please confirm opening hours and visit arrangements with the clinic before travelling.' },
]

export default function ContactUs() {
  const whatsappText = encodeURIComponent('Hello, I would like to enquire about an appointment at Smilecare Dental Clinic.')
  const whatsappUrl = clinic.whatsappNumber
    ? `https://wa.me/${clinic.whatsappNumber.replace(/\D/g, '')}?text=${whatsappText}`
    : `https://wa.me/?text=${whatsappText}`

  return (
    <>
      <SEO title="Contact Smilecare Dental Clinic | Punkunnam, Thrissur" description="Contact Smilecare Dental Clinic in Punkunnam, Thrissur. Send an appointment enquiry, ask a question or check directions. Enquiries do not confirm a booking." path="/contact-us" breadcrumbs={crumbs} image={images.reception.src} />
      <PageHero eyebrow="WE’RE HERE TO HELP" title={<>Let’s talk about<br /><em>your next visit.</em></>} text="Have a question or want to enquire about an appointment? Send us a message and the clinic team can help with next steps." image={images.reception} />
      <Breadcrumbs items={crumbs} />
      <section className="contact-main section-pad" id="appointment">
        <div className="container contact-main__grid">
          <Reveal className="contact-form-panel" >
            <span className="eyebrow">SEND AN ENQUIRY</span>
            <h2>How can we help?</h2>
            <p>Share a few details and we’ll be in touch to discuss availability. This is not a confirmed appointment.</p>
            <AppointmentForm />
          </Reveal>
          <div className="contact-aside">
            <Reveal className="contact-info-card">
              <h3>Find your way to us</h3>
              <div className="contact-info-item"><MapPin /><div><span>ADDRESS</span><p>{clinic.address}</p></div></div>
              <div className="contact-info-item"><Phone /><div><span>PHONE</span><p>{clinic.phone ? <a href={`tel:${clinic.phone.replace(/[^\d+]/g, '')}`} onClick={() => trackClinicEvent('phone_click', { location: 'contact_details' })}>{clinic.phone}</a> : 'To be confirmed by the clinic'}</p></div></div>
              <div className="contact-info-item"><Mail /><div><span>EMAIL</span><p>{clinic.email || 'To be confirmed by the clinic'}</p></div></div>
              <div className="contact-info-item"><Clock3 /><div><span>WORKING HOURS</span><p>{clinic.hours}</p></div></div>
              <a className="text-link" href={clinic.mapDirectionsUrl} target="_blank" rel="noreferrer">Open directions <ArrowUpRight size={15} /></a>
              <a className="whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackClinicEvent('whatsapp_click', { location: 'contact_details' })}><span className="whatsapp-icon">WA</span><span><strong>Prefer WhatsApp?</strong><small>Send a quick enquiry</small></span><ArrowUpRight size={16} /></a>
              {clinic.googleReviewUrl
                ? <a className="text-link" href={clinic.googleReviewUrl} target="_blank" rel="noreferrer">Read Google reviews <ArrowUpRight size={15} /></a>
                : <p className="small-note">Google review profile link will be added after the clinic confirms it.</p>}
            </Reveal>
            <Reveal className="map-panel">
              {clinic.mapEmbedUrl
                ? <iframe title="Map showing Smilecare Dental Clinic" src={clinic.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                : <div className="map-placeholder"><MapPin size={28} /><p>Map embed will be added<br />after the clinic address is confirmed.</p><a href={clinic.mapDirectionsUrl} target="_blank" rel="noreferrer">Explore Punkunnam, Thrissur <ArrowUpRight size={14} /></a></div>}
            </Reveal>
          </div>
        </div>
      </section>
      <section className="contact-faq section-pad section-soft">
        <div className="container faq-grid"><Reveal><SectionHeading eyebrow="CONTACT, MADE SIMPLE" title="Before you get in touch." text="A few notes to help you plan your enquiry." /></Reveal><Reveal><FaqAccordion items={contactFaqs} /></Reveal></div>
      </section>
    </>
  )
}
