export const dynamic = 'force-static'

export default function sitemap() {
	return ['/', '/en', '/contact', '/en/contact'].map(path => ({
		url: `https://swedon.se${path}`,
	}))
}
