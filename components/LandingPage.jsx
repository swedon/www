'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { FaDiscord } from 'react-icons/fa'
import { IoMail } from 'react-icons/io5'
import { discordInviteUrl } from '@/config/site'
import HeartbeatLogo from './HeartbeatLogo'
import SiteShell from './SiteShell'

export default function LandingPage({ initialContactOpen = false }) {
	const [contactOpen, setContactOpen] = useState(initialContactOpen)
	const landing = useTranslations('landing')

	return (
		<SiteShell contactOpen={contactOpen} setContactOpen={setContactOpen}>
			<main className='hero'>
				<h1 className='sr-only'>SWEDON</h1>
				<HeartbeatLogo />

				<div className='hero-actions'>
					<a className='button primary' href={discordInviteUrl}>
						<FaDiscord />
						{landing('joinDiscord')}
					</a>
					<button type='button' className='button secondary' onClick={() => setContactOpen(true)}>
						<IoMail />
						{landing('contactUs')}
					</button>
				</div>
			</main>
		</SiteShell>
	)
}
