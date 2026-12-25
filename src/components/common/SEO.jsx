import { Helmet } from 'react-helmet-async'
import { clinic } from '../../data/clinicData'
import { breadcrumbSchema } from '../../seo/schema'

export default function SEO({ title, description, path, breadcrumbs = [], noindex = false, image }) {
  const canonical = `${clinic.siteUrl}${path}`
  const schemas = [
    ...(breadcrumbs.length > 1 ? [breadcrumbSchema(breadcrumbs)] : []),
  ]

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      {clinic.googleSiteVerification && <meta name="google-site-verification" content={clinic.googleSiteVerification} />}
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={clinic.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </Helmet>
  )
}
