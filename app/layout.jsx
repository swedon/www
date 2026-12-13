import { GoogleAnalytics } from '@next/third-parties/google'
import { Inter } from 'next/font/google'
import '@/style/globals.css'

import ThemeClassSync from '@/components/ThemeClassSync'
import ThemeProvider from '@/components/ThemeProvider'
import { getPageMetadata } from '@/i18n/metadata'

const inter = Inter({ subsets: ['latin'] })
const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID

export const metadata = {
	metadataBase: new URL('https://swedon.se'),
	...getPageMetadata(),
}

export default function RootLayout({ children }) {
	return (
		<html lang='sv' suppressHydrationWarning>
			<body className={inter.className}>
				{googleAnalyticsId && <GoogleAnalytics gaId={googleAnalyticsId} />}
				<ThemeProvider>
					<ThemeClassSync />
					{children}
				</ThemeProvider>
			</body>
		</html>
	)
}
