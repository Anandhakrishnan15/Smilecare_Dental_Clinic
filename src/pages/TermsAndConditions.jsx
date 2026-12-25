import { FileText } from 'lucide-react'
import SEO from '../components/common/SEO'
import PageHero from '../components/common/PageHero'
import Breadcrumbs from '../components/common/Breadcrumbs'
import { termsSections } from '../data/legalContent'
import { images } from '../data/images'

const crumbs = [{ label: 'Home', to: '/' }, { label: 'Terms and conditions', to: '/terms-and-conditions' }]

export default function TermsAndConditions() {
  return (
    <>
      <SEO title="Terms & Conditions | Smilecare Dental Clinic" description="Review the provisional website terms for Smilecare Dental Clinic. These terms require clinic owner and legal review before publication." path="/terms-and-conditions" breadcrumbs={crumbs} />
      <PageHero eyebrow="WEBSITE INFORMATION" title={<>Clear terms,<br /><em>thoughtfully set.</em></>} text="These draft terms explain the intended use of this website. Please have the clinic owner review and approve them before publishing." image={images.reception} />
      <Breadcrumbs items={crumbs} />
      <section className="legal-section section-pad">
        <div className="container legal-layout">
          <aside className="legal-notice"><FileText size={23} /><span>Draft for clinic review</span><p>This page is a starting point and should be reviewed by a qualified legal adviser.</p></aside>
          <div className="legal-content"><p className="legal-updated">Effective date: To be confirmed</p><p className="lead">By using this website, you agree to use it responsibly and understand that its content is general information. These terms require review before launch.</p>{termsSections.map(([title, text], index) => <section key={title}><span className="eyebrow">0{index + 1} / TERMS</span><h2>{title}</h2><p>{text}</p></section>)}</div>
        </div>
      </section>
    </>
  )
}
