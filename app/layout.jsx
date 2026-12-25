import { GoogleAnalytics } from '@next/third-parties/google'
import { Inter } from 'next/font/google'
import '@/style/globals.css'

import MatrixBackground from '@/components/MatrixBackground'
import ThemeClassSync from '@/components/ThemeClassSync'
import ThemeProvider from '@/components/ThemeProvider'
import { discordInviteUrl, siteUrl } from '@/config/site'
import { getPageMetadata } from '@/i18n/metadata'

const inter = Inter({ subsets: ['latin'] })
const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID

export const metadata = {
	metadataBase: new URL(siteUrl),
	...getPageMetadata(),
}

const structuredData = {
	'@context': 'https://schema.org',
	'@graph': [
		{ '@type': 'WebSite', name: 'SWEDON', url: `${siteUrl}/` },
		{
			'@type': 'Organization',
			name: 'SWEDON',
			description: 'Gaming community',
			url: `${siteUrl}/`,
			logo: `${siteUrl}/images/logo-black.png`,
			sameAs: [discordInviteUrl],
		},
	],
}

export default function RootLayout({ children }) {
	return (
		<html lang='sv' suppressHydrationWarning>
			<body className={inter.className}>
				<script type='application/ld+json'>{JSON.stringify(structuredData)}</script>
				{googleAnalyticsId && <GoogleAnalytics gaId={googleAnalyticsId} />}
				<ThemeProvider>
					<ThemeClassSync />
					<MatrixBackground />
					{children}
				</ThemeProvider>
			</body>
		</html>
	)
}
