import { defaultLocale } from './locales'
import { getMessages } from './messages'

export function getPageMetadata(locale = defaultLocale, contact = false) {
	const messages = getMessages(locale)
	const { title, description } = contact ? messages.contactMetadata : messages.metadata
	const suffix = contact ? '/contact' : ''
	const canonical = locale === 'en' ? `/en${suffix}` : suffix || '/'

	return {
		title,
		description,
		alternates: {
			canonical,
			languages: {
				sv: suffix || '/',
				en: `/en${suffix}`,
				'x-default': suffix || '/',
			},
		},
		openGraph: {
			title,
			description,
			url: canonical,
			siteName: 'SWEDON',
			locale: locale === 'en' ? 'en_US' : 'sv_SE',
			type: 'website',
		},
	}
}
