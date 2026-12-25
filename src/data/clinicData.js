const clinicAddress = 'First Floor, Vee Cee Tower, Rama Devi Lane, near Westend Supermarket, Punkunnam, Thrissur, Kerala'

export const clinic = {
  name: 'Smilecare Dental Clinic',
  location: 'Punkunnam, Thrissur, Kerala, India',
  address: clinicAddress,
  phone: '+91 95399 53232',
  whatsappNumber: '919539953232',
  email: '',
  hours: 'Monday–Saturday: 10:00 AM–6:30 PM · Sunday: 10:00 AM–5:00 PM',
  contactDetailsVerified: false,
  googleReviewUrl: '',
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(clinicAddress)}&output=embed`,
  mapDirectionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`,
  socialLinks: [],
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.example.com',
  appointmentUrl: '/contact-us#appointment',
  formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  googleSiteVerification: import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || '',
}

export const clinicHighlights = [
  { value: '01', label: 'Care that starts with listening' },
  { value: '02', label: 'A clear, considered treatment plan' },
  { value: '03', label: 'A welcoming space for every visit' },
]

export const clinicValues = [
  {
    number: '01',
    title: 'Clarity before care',
    text: 'We believe patients should understand their options and feel comfortable asking questions at every step.',
  },
  {
    number: '02',
    title: 'Care with consideration',
    text: 'Every conversation starts with the person, their concerns and the care they are looking for.',
  },
  {
    number: '03',
    title: 'A thoughtful experience',
    text: 'From the first enquiry to a clinic visit, we aim to make the experience feel calm and welcoming.',
  },
]

export const whyChooseUs = [
  { title: 'A conversation-first approach', text: 'Time to talk through your concerns and understand what matters to you.' },
  { title: 'Clear next steps', text: 'An opportunity to discuss available options before deciding how to proceed.' },
  { title: 'A welcoming clinic', text: 'A considered, comfortable environment for individuals and families.' },
]
