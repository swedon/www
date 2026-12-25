import { projects } from '@/config/projects'
import { discordInviteUrl } from '@/config/site'
import { defaultLocale } from './locales'
import { getMessages } from './messages'

const pages = {
	home: { messageKey: 'metadata', suffix: '', detail: discordInviteUrl },
	contact: { messageKey: 'contactMetadata', suffix: '/contact', detail: discordInviteUrl },
	projects: { messageKey: 'projectsMetadata', suffix: '/projects', detail: projects.map(project => project.name).join(', ') },
}

export function getPageMetadata(locale = defaultLocale, page = 'home') {
	const { messageKey, suffix, detail } = pages[page]
	const { title, description: intro } = getMessages(locale)[messageKey]
	const description = `${intro} ${detail}`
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
			images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'SWEDON' }],
		},
		twitter: { card: 'summary_large_image' },
	}
}
