import React from 'react'
import { EXPERIENCES } from '@/constants'
import EECard from './EECard'

const Experience = () => {
  return (
	<section id="experience" className='border-0 my-20'>
		<h2>
			Experience
		</h2>

		<div className='p-4'>
			{EXPERIENCES.map((exp) => (
				<EECard
					place={exp.place}
					title={exp.title}
					date={exp.date}
					icon={exp.icon}
					key={exp.key}
					color={exp?.color}
				/>
			))}
		</div>
	</section>
  )
}

export default Experience