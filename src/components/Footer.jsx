import {
	RiFacebookFill,
	RiInstagramLine,
	RiLinkedinFill,
	RiTwitterXFill,
} from "@remixicon/react";
import React from "react";

const footerLinks = {
	company: ["Resources", "Blog", "Contact Us", "How We Work"],
	account: ["Sign Up", "Login", "Password Recovery", "Privacy Policy"],
};

const socialIcons = [
	{ icon: <RiTwitterXFill />, href: "#" },
	{ icon: <RiFacebookFill />, href: "#" },
	{ icon: <RiLinkedinFill />, href: "#" },
	{ icon: <RiInstagramLine />, href: "#" },
];

const VirtioueSVG = () => {
	return (
		<div className='w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-2 border-dashed border-red-500 overflow-hidden'>
			<svg viewBox='0 0 1000 200' className='w-full h-auto'>
				<text
					x='50%'
					y='50%'
					textAnchor='middle'
					dominantBaseline='middle'
					className=' sm:text-[14vw] md:text-[16vw] lg:text-[18vw] font-extrabold text-black whitespace-nowrap leading-none font-montserrat'
				>
					VIRTIOUE
				</text>
			</svg>
		</div>
	);
};

const VirtiqueFooter = () => {
	return (
		<>
			<footer className=' w-full relative overflow-hidden font-sans pt-16 sm:pt-24 lg:pt-32'>
				<div className=' max-w-7xl mx-auto px-6 lg:px-8'>
					<div className='mb-16 sm:mb-20 text-center flex flex-col items-center'>
						<h2 className='text-4xl sm:text-6xl lg:text-7xl font-bold text-black !leading-tight uppercase font-montserrat'>
							Ready to step into <br /> your digital future?
						</h2>
						<div className='mt-8 flex flex-col md:flex-row items-center justify-center gap-4'>
							<button className='bg-zinc-900 text-white font-semibold border-2 border-zinc-900 py-3 px-6 rounded-lg transition-transform hover:scale-105 w-full font-sans'>
								Get started
							</button>
							<button className='bg-transparent text-zinc-900 font-semibold py-3 px-6 rounded-lg border-2 border-zinc-300 transition-colors hover:bg-gray-100 w-full min-w-max font-sans'>
								Watch a Demo
							</button>
						</div>
					</div>

					<hr className='border-gray-200 -z-20' />

					<div className='text-center sm:text-start'>
						<div className=' gap-8 lg:gap-16 py-12 justify-self-end'>
							<div className='flex flex-wrap justify-center gap-8'>
								<div>
									<h3 className='font-bold text-black mb-4 font-montserrat'>
										Company
									</h3>
									<ul className='space-y-3'>
										{footerLinks.company.map((link) => (
											<li key={link}>
												<a
													href='#'
													className='text-gray-600 hover:text-black font-sans'
												>
													{link}
												</a>
											</li>
										))}
									</ul>
								</div>

								<div>
									<h3 className='font-bold text-black mb-4 font-montserrat'>
										Account
									</h3>
									<ul className='space-y-3'>
										{footerLinks.account.map((link) => (
											<li key={link}>
												<a
													href='#'
													className='text-gray-600 hover:text-black font-sans'
												>
													{link}
												</a>
											</li>
										))}
									</ul>
								</div>

								<div className=''>
									<h3 className='font-bold text-black mb-4 font-montserrat'>
										Features
									</h3>
									<div className='flex items-center gap-4'>
										{socialIcons.map((social, index) => (
											<a
												key={index}
												href={social.href}
												className='text-gray-600 hover:text-black'
											>
												{social.icon}
											</a>
										))}
									</div>
								</div>
							</div>
						</div>

						<div className='z-10 w-full @container'>
							<span className=' text-[21cqw] font-extrabold text-black whitespace-nowrap leading-none font-montserrat'>
								VIRTIOUE
							</span>
						</div>
					</div>
				</div>
				<div
					className='absolute 
        -z-10 bottom-0 left-0 flex items-end lg:justify-start'
				>
					<img
						src='/persona.png'
						alt='Person wearing a VR headset'
						className='w-full max-w-[35%] lg:max-w-2xl  z-0'
					/>
				</div>
			</footer>
		</>
	);
};

export default VirtiqueFooter;
