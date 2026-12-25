import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import LandingPage from '@/components/LandingPage'
import SiteIntlProvider from '@/components/SiteIntlProvider'
import { isLocale, locales } from '@/i18n/locales'
import { getPageMetadata } from '@/i18n/metadata'

export function generateStaticParams() {
	return locales.map(locale => ({ locale }))
}

export const dynamicParams = false

export async function generateMetadata({ params }) {
	const { locale } = await params
	setRequestLocale(locale)
	return getPageMetadata(locale, 'contact')
}

export default async function LocaleContact({ params }) {
	const { locale } = await params
	if (!isLocale(locale)) notFound()
	setRequestLocale(locale)

	return (
		<SiteIntlProvider initialLocale={locale}>
			<LandingPage initialContactOpen />
		</SiteIntlProvider>
	)
}
