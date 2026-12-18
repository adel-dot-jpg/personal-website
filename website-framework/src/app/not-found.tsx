import Image from "next/image"
import TransitionLink from "../../components/TransitionLink";

export default function NotFound() {
	return (
	  <div className="h-screen flex items-center justify-center flex-col text-center">
		<Image
			src='/CBT.svg'
			alt='cherry blossom tree (CBT)'
			height={700}
			width={700}
			className='absolute -z-10'
		/>
		<div className='absolute -z-20 h-[35vh] w-[35vh] bg-linear-to-b from-[var(--radial)] to-transparent rounded-full border-b border-[#2f2937]'></div>
		<h1 className='text-5xl font-bold'>404.</h1>
		<p className='text-xl mt-4 bg-linear-to-b from-[var(--secondary)] via-[var(--secondary)] to-transparent px-3 py-2 border-b border-[var(--radial)]'>The page you&apos;re looking for doesn&apos;t exist. try going back 
			<TransitionLink href='/' className='text-[var(--secondary)] brightness-200 underline ml-1'>
				 Home.
			</TransitionLink>
			<br/> Or stay here, where it&apos;s quieter...
		</p>
	  </div>
	);
  }
  