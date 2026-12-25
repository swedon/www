'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect } from 'react'
import { IoMail } from 'react-icons/io5'
import { discordInviteUrl } from '@/config/site'
import logoBlack from '@/public/images/logo-black.png'
import logoWhite from '@/public/images/logo-white.png'
import BackgroundAnimationToggle from './BackgroundAnimationToggle'
import ContactModal from './ContactModal'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeSwitcher from './ThemeSwitcher'

export default function SiteShell({ children, contactOpen, setContactOpen }) {
	const locale = useLocale()
	const pathname = usePathname()
	const t = useTranslations('landing')
	const localePrefix = locale === 'sv' ? '' : `/${locale}`

	useEffect(() => {
		document.documentElement.lang = locale
	}, [locale])

	return (
		<>
			<div className='site-shell'>
				<header className='topbar'>
					<nav className='site-nav'>
						<Link className='brand-mark' href={localePrefix || '/'}>
							<Image src={logoBlack} alt='SWEDON' priority className='brand-logo brand-logo-light' />
							<Image src={logoWhite} alt='SWEDON' priority className='brand-logo brand-logo-dark' />
						</Link>
						<Link
							className='button ghost'
							href={`${localePrefix}/projects`}
							aria-current={pathname.endsWith('/projects') ? 'page' : undefined}
						>
							{t('projects')}
						</Link>
					</nav>
					<div className='top-actions' data-nosnippet>
						<BackgroundAnimationToggle />
						<ThemeSwitcher />
						<button type='button' className='button ghost' onClick={() => setContactOpen(true)}>
							<IoMail />
							{t('contact')}
						</button>
					</div>
				</header>

				{children}

				<footer className='site-footer'>
					<a className='site-footer-discord' href={discordInviteUrl}>
						{discordInviteUrl}
					</a>
					<span className='copyright'>&copy; {new Date().getFullYear()} SWEDON</span>
					<span data-nosnippet>
						<LanguageSwitcher />
					</span>
				</footer>
			</div>

			<ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
		</>
	)
}
