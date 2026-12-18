import React from 'react'
import Image from "next/image"

const page = () => {
	const resumePath = '../../../../';
	const resumeName = ;
  	return (
		<>
			<div className='h-screen bg-[#3d3042]/85'>
				<Image
					src='/petals.svg'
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

			</div>	

			<div className='h-screen w-[80vw] absolute top-0 left-1/2 transform -translate-x-1/2 bg-red-500'>
				
			</div>
		</>
  	)
}

export default page
