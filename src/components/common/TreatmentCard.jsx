import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { trackClinicEvent } from '../../utils/analytics'

export default function TreatmentCard({ treatment, compact = false }) {
  return (
    <article className={`treatment-card${compact ? ' treatment-card--compact' : ''}`}>
      <div className="treatment-card__image">
        <img src={treatment.image.src} alt={treatment.image.alt} loading="lazy" />
        {!treatment.confirmed && <span className="provisional-tag">Service to be confirmed</span>}
      </div>
      <div className="treatment-card__body">
        <div className="treatment-card__title-row">
          <h3>{treatment.name}</h3>
          <span className="treatment-card__index">{treatment.id.slice(0, 2).toUpperCase()}</span>
        </div>
        <p>{treatment.summary}</p>
        <Link className="text-link" to={`/treatments#${treatment.id}`} onClick={() => trackClinicEvent('treatment_link_click', { treatment_id: treatment.id })}>Explore treatment <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  )
}
