import { setRequestLocale } from 'next-intl/server'
import ProjectsPage from '@/components/ProjectsPage'
import SiteIntlProvider from '@/components/SiteIntlProvider'
import { defaultLocale } from '@/i18n/locales'
import { getPageMetadata } from '@/i18n/metadata'

export const metadata = getPageMetadata(defaultLocale, 'projects')

export default function Projects() {
	setRequestLocale(defaultLocale)

	return (
		<SiteIntlProvider initialLocale={defaultLocale}>
			<ProjectsPage />
		</SiteIntlProvider>
	)
}
