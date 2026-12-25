import { ShieldCheck } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { privacySections } from '../data/legalContent'
import { images } from '../data/images'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Privacy policy', to: '/privacy-policy' }]

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy | Smilecare Dental Clinic" description="Read the provisional privacy information for the Smilecare Dental Clinic website. Clinic owner review and verified data-controller details are required before publication." path="/privacy-policy" breadcrumbs={crumbs} />
      <PageHero eyebrow="YOUR INFORMATION" title={<>Privacy,<br /><em>with care.</em></>} text="A plain-language overview of how information may be handled when you use this website. The clinic owner must review and approve this page before publication." image={images.family} />
      <Breadcrumbs items={crumbs} />
      <section className="legal-section section-pad">
        <div className="container legal-layout">
          <aside className="legal-notice"><ShieldCheck size={23} /><span>Draft for clinic review</span><p>This page is a starter template, not legal advice or a claim of legal compliance.</p></aside>
          <div className="legal-content"><p className="legal-updated">Last reviewed: To be completed by the clinic</p><p className="lead">Smilecare Dental Clinic respects your privacy. This draft explains the information that may be collected through this website and what the clinic needs to confirm before launch.</p>{privacySections.map(([title, text], index) => <section key={title}><span className="eyebrow">0{index + 1} / PRIVACY</span><h2>{title}</h2><p>{text}</p></section>)}</div>
        </div>
      </section>
    </>
  )
}
