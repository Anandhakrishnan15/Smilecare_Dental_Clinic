import { cloneElement, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, LoaderCircle } from 'lucide-react'
import { appointmentSchema } from './appointmentSchema'
import { submitEnquiry } from './submitEnquiry'
import { clinic } from '../../data/clinicData'
import { trackClinicEvent } from '../../utils/analytics'

const reasons = [
  'General dental enquiry',
  'Tooth pain or concern',
  'Cleaning and oral hygiene',
  'Cosmetic or alignment enquiry',
  'Child’s dental care',
  'Other',
]

export default function AppointmentForm() {
  const [submission, setSubmission] = useState(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { name: '', phone: '', email: '', date: '', time: '', reason: '', message: '', consent: false },
  })

  const onSubmit = async (values) => {
    setSubmission(null)
    try {
      const result = await submitEnquiry(values)
      trackClinicEvent('contact_form_submission', { form_name: 'appointment_enquiry' })
      setSubmission({ type: 'success', message: result.message })
    } catch (error) {
      setSubmission({ type: 'error', message: error.message })
    }
  }

  const minDate = new Date().toISOString().slice(0, 10)

  return (
    <form className="appointment-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <Field label="Full name" required error={errors.name?.message}>
          <input autoComplete="name" placeholder="Your name" {...register('name')} aria-invalid={Boolean(errors.name)} />
        </Field>
        <Field label="Mobile number" required error={errors.phone?.message}>
          <input autoComplete="tel" inputMode="tel" placeholder="+91 00000 00000" {...register('phone')} aria-invalid={Boolean(errors.phone)} />
        </Field>
        <Field label="Email address" hint="Optional" error={errors.email?.message}>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} aria-invalid={Boolean(errors.email)} />
        </Field>
        <Field label="Preferred date" required error={errors.date?.message}>
          <input type="date" min={minDate} {...register('date')} aria-invalid={Boolean(errors.date)} />
        </Field>
        <Field label="Preferred time" required error={errors.time?.message}>
          <select {...register('time')} aria-invalid={Boolean(errors.time)}>
            <option value="">Select a time</option>
            <option>Morning</option><option>Afternoon</option><option>Evening</option>
          </select>
        </Field>
        <Field label="Reason for visit" required error={errors.reason?.message}>
          <select {...register('reason')} aria-invalid={Boolean(errors.reason)}>
            <option value="">Choose a reason</option>
            {reasons.map((reason) => <option key={reason}>{reason}</option>)}
          </select>
        </Field>
        <Field label="Anything else you'd like us to know?" className="form-field--full" hint="Optional" error={errors.message?.message}>
          <textarea rows="4" placeholder="Share a little more about your enquiry (please avoid sensitive medical details)." {...register('message')} aria-invalid={Boolean(errors.message)} />
        </Field>
      </div>
      <div className="consent-row">
        <input id="privacy-consent" type="checkbox" {...register('consent')} aria-invalid={Boolean(errors.consent)} />
        <label htmlFor="privacy-consent">I agree that the clinic may use my information to respond to this enquiry. See the <Link to="/privacy-policy">privacy notice</Link>.</label>
      </div>
      {errors.consent && <p className="field-error" role="alert">{errors.consent.message}</p>}
      {submission && (
        <div className={`form-message form-message--${submission.type}`} role={submission.type === 'error' ? 'alert' : 'status'}>
          <p>{submission.message}</p>
          {submission.type === 'error' && (
            <a href={whatsappHref()} target="_blank" rel="noreferrer" onClick={() => trackClinicEvent('whatsapp_click', { location: 'form_error' })}>Try WhatsApp instead <ArrowRight size={15} /></a>
          )}
        </div>
      )}
      <button className="button button--primary form-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? <><LoaderCircle className="spinner" size={17} /> Sending enquiry…</> : <>Send an enquiry <ArrowRight size={16} /></>}
      </button>
      <p className="form-note">This form sends an enquiry only. It does not book or confirm an appointment.</p>
    </form>
  )
}

function Field({ label, required, hint, error, className = '', children }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}{hint && <small>{hint}</small>}</label>
      {cloneElement(children, { id })}
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  )
}

function whatsappHref() {
  const number = clinic.whatsappNumber.replace(/\D/g, '')
  const text = encodeURIComponent('Hello, I would like to enquire about an appointment at Smilecare Dental Clinic.')
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`
}
