import { clinic } from '../data/clinicData'

export function dentistSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: clinic.name,
    url: clinic.siteUrl,
    address: {
      '@type': 'PostalAddress',
      ...(clinic.contactDetailsVerified ? { streetAddress: clinic.address } : {}),
      addressLocality: 'Thrissur',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    ...(clinic.contactDetailsVerified && clinic.phone ? { telephone: clinic.phone } : {}),
    ...(clinic.contactDetailsVerified && clinic.email ? { email: clinic.email } : {}),
    ...(clinic.contactDetailsVerified
      ? {
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '10:00',
              closes: '18:30',
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: 'Sunday',
              opens: '10:00',
              closes: '17:00',
            },
          ],
        }
      : {}),
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: clinic.name,
    url: clinic.siteUrl,
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `${clinic.siteUrl}${item.to}`,
    })),
  }
}
