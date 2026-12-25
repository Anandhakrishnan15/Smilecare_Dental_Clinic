import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { trackClinicEvent } from '../../utils/analytics'

export default function ButtonLink({ to, children, variant = 'primary', className = '', external = false, analyticsEvent }) {
  const classes = `button button--${variant} ${className}`
  const content = <>{children}<ArrowUpRight size={16} aria-hidden="true" /></>
  const handleClick = () => {
    if (analyticsEvent) trackClinicEvent(analyticsEvent, { destination: to })
  }

  if (external) {
    return <a className={classes} href={to} target="_blank" rel="noreferrer" onClick={handleClick}>{content}</a>
  }
  return <Link className={classes} to={to} onClick={handleClick}>{content}</Link>
}
