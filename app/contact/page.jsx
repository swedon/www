import { setRequestLocale } from 'next-intl/server'
import LandingPage from '@/components/LandingPage'
import SiteIntlProvider from '@/components/SiteIntlProvider'
import { defaultLocale } from '@/i18n/locales'
import { getPageMetadata } from '@/i18n/metadata'

export const metadata = getPageMetadata(defaultLocale, 'contact')

export default function Contact() {
	setRequestLocale(defaultLocale)

	return (
		<SiteIntlProvider initialLocale={defaultLocale}>
			<LandingPage initialContactOpen />
		</SiteIntlProvider>
	)
}
