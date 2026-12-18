import React from 'react'
import { PROJECTS } from '../../../../../constants'
import ProjectSummaryCard from './ProjectSummaryCard'
import Image from "next/image"

const page = () => {
  return (
	<>
		<Image
			src='petals.svg'
			alt='scattered cherry blossom petals'
			height={100}
			width={1000}
			className='absolute -z-10'
		/>

		<Image
			src='petals.svg'
			alt='scattered cherry blossom petals'
			height={100}
			width={1000}
			className='absolute -z-10 left-100 top-150'
		/>

		<header className='lg:w-[50vw] text-center'>
			<h1 className='text-3xl font-bold lg:my-5 p-5 text-[var(--secondary)] brightness-150'>
				Personal Projects Reference List
			</h1>

			<p className='text-xl px-3 lg:pl-10 lg:pr-0'>
				Below are some cool things I made.
			</p>
		</header>

		<section className='flex justify-around flex-col bg-[radial-gradient(closest-side_at_50%_50%,_var(--radial),_transparent)] pt-10 pb-22'>
			{PROJECTS.map((proj) => (
				<ProjectSummaryCard
					title={proj.title}
					key={proj.key}
					description={proj.description}
					technologies={proj.technologies}
					status={proj.status}
					lastUpdate={proj.lastUpdate}
					href={proj.href}
					bg={proj.bg}
					projLink={proj.projLink}
					repoLink={proj.repoLink}
				/>
			))}
		</section>
	</>
  )
}

export default page
