import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { clinic } from './data/clinicData'
import { dentistSchema, organizationSchema } from './seo/schema'
import ScrollToTop from './utils/ScrollToTop'
import ErrorBoundary from './components/layout/ErrorBoundary'
import SiteLayout from './components/layout/SiteLayout'

const Home = lazy(() => import('./pages/Home'))
const AboutUs = lazy(() => import('./pages/AboutUs'))
const Treatments = lazy(() => import('./pages/Treatments'))
const ContactUs = lazy(() => import('./pages/ContactUs'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoading() {
  return <div className="page-loading" role="status"><span className="loading-dot" />Loading page…</div>
}

function StructuredData() {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: clinic.name,
    url: clinic.siteUrl,
  }
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(dentistSchema())}</script>
      <script type="application/ld+json">{JSON.stringify(organizationSchema())}</script>
      <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
    </Helmet>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <StructuredData />
      <ScrollToTop />
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="about-us" element={<AboutUs />} />
            <Route path="treatments" element={<Treatments />} />
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
