// Single source of truth for HAWILI's contact details and external URLs.
// Import from here; never hard-code these values in components.
// Leave a value as null to hide it everywhere it would appear.

export const site = {
  email: 'linoxmloka@gmail.com',
  // International format for display, e.g. '+255 712 345 678'.
  phone: '+255 747 945 986',
  // Digits only, with country code and no '+', e.g. '255712345678'.
  whatsapp: '255747945986',
  location: 'Ilala, Dar es Salaam',
  // Where customers sign in to the HAWILI app. No app is live yet, so nothing links to it.
  appLoginUrl: null,
}

export const mailtoHref = (subject, body) => {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${site.email}${query ? `?${query}` : ''}`
}

export const phoneHref = () => (site.phone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : null)

export const whatsappHref = (message) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}` : null
