export function trackClinicEvent(event, parameters = {}) {
  if (typeof window === 'undefined') return

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...parameters })
    return
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', event, parameters)
  }
}
