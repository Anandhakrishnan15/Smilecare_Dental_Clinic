import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sparkles, Phone, MessageCircle } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { trackClinicEvent } from '../../utils/analytics'
import { clinic } from '../../data/clinicData'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const scrollAnchor = useRef(0)
  const menuOpenRef = useRef(false)
  const whatsappUrl = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent('Hello, I would like to enquire about an appointment at Smilecare Dental Clinic.')}`

  useEffect(() => {
    const currentY = window.scrollY
    scrollAnchor.current = currentY
    setHeaderHidden(currentY > 100)

    const handleScroll = () => {
      const scrollY = window.scrollY
      const distance = scrollY - scrollAnchor.current

      if (scrollY <= 100 || menuOpenRef.current) {
        setHeaderHidden(false)
        scrollAnchor.current = scrollY
        return
      }

      if (distance > 5) {
        setHeaderHidden(true)
        scrollAnchor.current = scrollY
      } else if (distance < -5) {
        setHeaderHidden(false)
        scrollAnchor.current = scrollY
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => {
    menuOpenRef.current = false
    setMenuOpen(false)
  }

  return (
    <header className={`site-header${headerHidden && !menuOpen ? ' is-hidden' : ''}`}>
      <div className="announcement">
        <span>Thoughtful dental care, centred around you</span>
        <span className="announcement__location">Punkunnam · Thrissur</span>
      </div>
      <div className="header-main container">
        <Link className="brand" to="/" aria-label="Smilecare Dental Clinic home" onClick={closeMenu}>
          <span className="brand__mark"><Sparkles size={20} strokeWidth={1.7} aria-hidden="true" /></span>
          <span className="brand__text"><strong>smilecare</strong><small>DENTAL CLINIC</small></span>
        </Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            const nextMenuOpen = !menuOpenRef.current
            menuOpenRef.current = nextMenuOpen
            setHeaderHidden(false)
            setMenuOpen(nextMenuOpen)
          }}
        >{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `primary-nav__link${isActive ? ' is-active' : ''}`}
              onClick={() => {
                closeMenu()
                if (item.to === '/treatments') trackClinicEvent('treatment_link_click', { location: 'navigation' })
              }}
            >{item.label}</NavLink>
          ))}
          <Link
            className="button button--small button--primary nav-cta"
            to="/contact-us#appointment"
            onClick={() => {
              closeMenu()
              trackClinicEvent('appointment_cta_click', { location: 'navigation' })
            }}
          >
            Book an Appointment <span aria-hidden="true">↗</span>
          </Link>
          <div className="mobile-contact-actions">
            <a href={`tel:${clinic.phone.replace(/[^\d+]/g, '')}`} onClick={() => trackClinicEvent('phone_click', { location: 'mobile_navigation' })}><Phone size={16} /> Call the clinic</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackClinicEvent('whatsapp_click', { location: 'mobile_navigation' })}><MessageCircle size={16} /> WhatsApp enquiry</a>
          </div>
        </nav>
      </div>
    </header>
  )
}
