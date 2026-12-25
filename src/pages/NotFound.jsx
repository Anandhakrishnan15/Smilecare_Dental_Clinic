import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react'
import SEO from '../components/common/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found | Smilecare Dental Clinic" description="The page you’re looking for could not be found. Return to Smilecare Dental Clinic’s home page or contact the clinic." path="/404" noindex />
      <section className="not-found container">
        <span className="eyebrow"><Sparkles size={14} /> A LITTLE DETOUR</span>
        <p className="not-found__number">404</p>
        <h1>This page wandered<br /><em>off to floss.</em></h1>
        <p>The page you’re looking for isn’t here. Let’s help you find your way.</p>
        <div className="not-found__actions"><Link className="button button--primary" to="/"><ArrowLeft size={16} /> Back to home</Link><Link className="text-link" to="/contact-us">Contact us <ArrowUpRight size={15} /></Link></div>
      </section>
    </>
  )
}
