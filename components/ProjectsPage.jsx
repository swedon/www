'use client'

import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { SiCurseforge } from 'react-icons/si'
import { projects } from '@/config/projects'
import SiteShell from './SiteShell'

const linkTypes = {
	curseforge: { label: 'CurseForge', icon: SiCurseforge },
	github: { label: 'GitHub', icon: FaGithub },
}

export default function ProjectsPage() {
	const [contactOpen, setContactOpen] = useState(false)
	const locale = useLocale()
	const t = useTranslations('landing')

	return (
		<SiteShell contactOpen={contactOpen} setContactOpen={setContactOpen}>
			<main className='projects'>
				<h1>{t('projects')}</h1>
				<ul className='project-list'>
					{projects.map(project => (
						<li key={project.id} className='project-card'>
							<Image src={project.image} alt='' className='project-image' />
							<h2>{project.name}</h2>
							<p>{project.description[locale]}</p>
							<div className='project-links'>
								{Object.entries(project.links).map(([type, url]) => {
									const { label, icon: Icon } = linkTypes[type]
									return (
										<a key={type} className='button secondary' href={url}>
											<Icon />
											{label}
										</a>
									)
								})}
							</div>
						</li>
					))}
				</ul>
			</main>
		</SiteShell>
	)
}
