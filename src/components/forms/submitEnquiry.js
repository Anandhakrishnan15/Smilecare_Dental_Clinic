import { clinic } from '../../data/clinicData'

export async function submitEnquiry(values) {
  if (!clinic.formEndpoint) {
    throw new Error('Online enquiries are not connected yet. Please use the WhatsApp enquiry option or contact the clinic directly.')
  }

  let response
  try {
    response = await fetch(clinic.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })
  } catch {
    throw new Error('We could not send your enquiry. Please check your connection or contact the clinic directly.')
  }

  if (!response.ok) {
    throw new Error('Your enquiry could not be sent right now. Please try again or contact the clinic directly.')
  }

  return { message: 'Your enquiry was sent. The clinic will contact you to discuss availability; no appointment is confirmed yet.' }
}
