import React from 'react'
import Image from "next/image"
import Viewer from './viewer'

const page = () => {
  	return (
		<>
			<div className='h-screen bg-[#3d3042]/50'>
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

			<div className='h-screen w-full lg:w-[80vw] absolute top-0 left-1/2 -translate-x-1/2 border-b-2 border-pink-500 overflow-hidden'>
				<Viewer />
			</div>
		</>
  	)
}

export default page
