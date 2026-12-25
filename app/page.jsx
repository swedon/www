import { setRequestLocale } from 'next-intl/server'
import LandingPage from '@/components/LandingPage'
import SiteIntlProvider from '@/components/SiteIntlProvider'
import { defaultLocale } from '@/i18n/locales'

export default function Home() {
	setRequestLocale(defaultLocale)

	return (
		<SiteIntlProvider initialLocale={defaultLocale}>
			<LandingPage />
		</SiteIntlProvider>
	)
}
