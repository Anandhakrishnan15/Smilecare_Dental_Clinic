import { ArrowUpRight, Heart, Leaf, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Breadcrumbs from '../components/common/Breadcrumbs'
import SectionHeading from '../components/common/SectionHeading'
import Reveal from '../components/common/Reveal'
import FinalCTA from '../components/common/FinalCTA'
import ClinicGallery from '../components/common/ClinicGallery'
import { clinic, clinicValues } from '../data/clinicData'
import { doctors } from '../data/doctors'
import { images } from '../data/images'
import { trackClinicEvent } from '../utils/analytics'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'About us', to: '/about-us' }]

export default function AboutUs() {
  return (
    <>
      <SEO title="About Smilecare Dental Clinic | Thrissur" description="Learn about Smilecare Dental Clinic’s patient-first approach in Punkunnam, Thrissur, and meet the dental team as verified profiles become available." path="/about-us" breadcrumbs={crumbs} image={images.reception.src} />
      <PageHero eyebrow="A LITTLE ABOUT US" title={<>Care that feels<br /><em>like it’s yours.</em></>} text="We’re building a dental experience around good conversations, thoughtful care and feeling welcome from the moment you arrive." image={images.reception} />
      <Breadcrumbs items={crumbs} />

      {/* <section className="about-intro section-pad">
        <div className="container about-intro__grid">
          <Reveal><span className="eyebrow">OUR APPROACH</span><h2>Dental care is personal.<br />We think it should feel that way.</h2></Reveal>
          <Reveal><p className="lead">Smilecare Dental Clinic is being shaped around a simple idea: people deserve to feel heard and informed when it comes to their oral health.</p><p>We want to make room for questions, clear explanations and considered next steps. Whether you are getting in touch for yourself or a family member, we hope your experience feels warm, steady and respectful.</p><p>More about the clinic’s history, team and facilities will be added when verified details are available.</p></Reveal>
        </div>
      </section> */}

      {/* <section className="about-story section-pad section-soft">
        <div className="container about-story__grid">
          <Reveal className="about-story__image" clipReveal><img src={images.consultation.src} alt={images.consultation.alt} loading="lazy" /><div className="about-story__badge"><Sparkles size={20} /><span>Listen first.<br />Care thoughtfully.</span></div></Reveal>
          <Reveal className="about-story__copy"><span className="eyebrow">OUR PURPOSE</span><h2>Making room<br />for better care.</h2><p>Our mission is to create a supportive dental care experience where patients can understand their options and make informed decisions with their clinician.</p><p>Clinic history and milestones will be added here after confirmation by the Smilecare team.</p><a className="text-link" href={clinic.mapDirectionsUrl} target="_blank" rel="noreferrer">Find us in Thrissur <ArrowUpRight size={15} /></a></Reveal>
        </div>
      </section> */}

      {/* <section className="values-section section-pad">
        <div className="container">
          <Reveal><SectionHeading eyebrow="WHAT GUIDES US" title="A few things we’ll always make time for." text="The principles behind the way we hope every patient feels when they visit." centered /></Reveal>
          <div className="values-grid">
            {clinicValues.map((value, index) => (
              <Reveal key={value.number} delay={index * 0.08}>
                <article className="value-card"><span className="value-card__number">{value.number}</span><span className="value-card__icon">{[<Heart key="h" />, <Leaf key="l" />, <Sparkles key="s" />][index]}</span><h3>{value.title}</h3><p>{value.text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section className="team-section section-pad section-lavender">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="MEET THE DENTISTS" title="People make the practice." text="Clinician profiles will be added after names, credentials and biographies are verified by the clinic." /><span className="profile-placeholder-note">PROFILE DETAILS IN PROGRESS</span></div>
          <div className="team-grid">
            {doctors.map((doctor) => (
              <Reveal key={doctor.name}>
                <article className="team-card">
                  <div className="team-card__image"><img src={doctor.image} alt={doctor.alt} loading="lazy" /><span>Profile coming soon</span></div>
                  <div className="team-card__details"><span className="eyebrow">SMILECARE DENTAL TEAM</span><h3>{doctor.name}</h3><p>{doctor.bio}</p><small>Qualifications and years of experience: to be confirmed.</small></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section className="facilities-section section-pad">
        <div className="container facilities-grid">
          <Reveal className="facilities-copy"><span className="eyebrow">THE CLINIC</span><h2>Designed around<br />your visit.</h2><p>We’ll share more about the clinic’s infrastructure and equipment once those details and photographs are confirmed. If you have a question about access or amenities, please ask before your visit.</p><Link className="text-link" to="/contact-us">Contact the team <ArrowUpRight size={15} /></Link></Reveal>
          <Reveal className="facilities-image" clipReveal><img src={images.equipment.src} alt={images.equipment.alt} loading="lazy" /><img className="facilities-image__small" src={images.family.src} alt={images.family.alt} loading="lazy" /></Reveal>
        </div>
      </section> */}

      <ClinicGallery aboutPage />

      <section className="patient-first section-pad section-dark">
        <div className="container patient-first__inner"><span className="eyebrow eyebrow--light">PATIENT-FIRST, ALWAYS</span><h2>Good care leaves room<br />for your questions.</h2><p>Talk through your concerns and take the next step when you feel ready.</p><Link className="button button--primary" to="/contact-us#appointment" onClick={() => trackClinicEvent('appointment_cta_click', { location: 'about_patient_first' })}>Book an Appointment <ArrowUpRight size={16} /></Link></div>
      </section>
      <div className="container"><FinalCTA /></div>
    </>
  )
}
