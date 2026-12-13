import { NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import LandingPage from '@/components/LandingPage'
import SiteIntlProvider from '@/components/SiteIntlProvider'
import { defaultLocale } from '@/i18n/locales'
import { getMessages } from '@/i18n/messages'
import { getPageMetadata } from '@/i18n/metadata'

export const metadata = getPageMetadata(defaultLocale, true)

export default function Contact() {
	setRequestLocale(defaultLocale)

	return (
		<NextIntlClientProvider locale={defaultLocale} messages={getMessages(defaultLocale)}>
			<SiteIntlProvider initialLocale={defaultLocale}>
				<LandingPage initialContactOpen />
			</SiteIntlProvider>
		</NextIntlClientProvider>
	)
}
