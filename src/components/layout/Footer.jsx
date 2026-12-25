import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react'
import { clinic } from '../../data/clinicData'
import { treatments } from '../../data/treatments'
import { trackClinicEvent } from '../../utils/analytics'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand brand--footer" to="/">
            <span className="brand__mark"><span>S</span></span>
            <span className="brand__text"><strong>smilecare</strong><small>DENTAL CLINIC</small></span>
          </Link>
          <p>Considered dental care, with a little more room to breathe.</p>
          <Link className="text-link text-link--light" to="/about-us">Get to know us <ArrowUpRight size={15} /></Link>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/about-us">About the clinic</Link>
          <Link to="/treatments">Treatments</Link>
          <Link to="/contact-us">Contact</Link>
          {clinic.socialLinks.length > 0
            ? clinic.socialLinks.map((social) => <a href={social.url} target="_blank" rel="noreferrer" key={social.label}>{social.label} <ArrowUpRight size={13} /></a>)
            : <span>Social links to be confirmed</span>}
        </div>
        <div className="footer-column">
          <h3>Care topics</h3>
          {treatments.slice(0, 3).map((treatment) => (
            <Link
              to={`/treatments#${treatment.id}`}
              key={treatment.id}
              onClick={() => trackClinicEvent('treatment_link_click', { treatment_id: treatment.id, location: 'footer' })}
            >{treatment.name}</Link>
          ))}
          <Link to="/treatments" onClick={() => trackClinicEvent('treatment_link_click', { location: 'footer' })}>Explore all topics <ArrowUpRight size={13} /></Link>
        </div>
        <div className="footer-column footer-contact">
          <h3>Visit or enquire</h3>
          <span><MapPin size={16} />{clinic.address}</span>
          <span><Phone size={16} />{clinic.phone
            ? <a href={`tel:${clinic.phone.replace(/[^\d+]/g, '')}`} onClick={() => trackClinicEvent('phone_click', { location: 'footer' })}>{clinic.phone}</a>
            : 'Phone number to be confirmed'}</span>
          <span><Mail size={16} />{clinic.email || 'Email address to be confirmed'}</span>
          {clinic.googleReviewUrl
            ? <a href={clinic.googleReviewUrl} target="_blank" rel="noreferrer">Google reviews <ArrowUpRight size={14} /></a>
            : <span>Google review profile link to be confirmed</span>}
          <a href={clinic.mapDirectionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {clinic.name}. Website information is provisional.</span>
        <div><Link to="/privacy-policy">Privacy</Link><Link to="/terms-and-conditions">Terms</Link></div>
      </div>
    </footer>
  )
}
