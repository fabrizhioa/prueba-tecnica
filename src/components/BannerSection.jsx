import React from "react";

import { RiFocusFill, RiFullscreenLine, RiUser4Line } from "@remixicon/react";

const features = [
	{
		icon: <RiFocusFill size={28} className='text-white' />,
		title: "Unmatched Immersion and Realism",
		description:
			"Experience lifelike environments that engage all your senses.",
	},
	{
		icon: <RiUser4Line size={28} className='text-white' />,
		title: "Seamless Integration with Your Lifestyle",
		description: "Our VR solutions fit effortlessly into your daily routine.",
	},
	{
		icon: <RiFullscreenLine size={28} className='text-white' />,
		title: "Cutting-Edge Every Technology",
		description: "Designed for both casual users and professionals alike.",
	},
];

const VirtualShoppingBanner = () => {
	return (
		<div className='bg-zinc-900 min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans'>
			<div className='bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 max-w-6xl w-full'>
				<header className='mb-6 sm:mb-8'>
					<h1 className='text-4xl sm:text-5xl lg:text-7xl font-extrabold text-black !leading-tight font-montserrat'>
						Redefining <span className='text-black'>✲</span> the Future of
						Virtual Shopping
					</h1>
				</header>

				<div className='flex flex-col sm:flex-row justify-between text-gray-700 text-base sm:text-lg mb-8 lg:mb-12 font-sans'>
					<p className='mb-2 sm:mb-0'>Shopping made real and simple.</p>
					<p>From VR worlds to easy setup.</p>
				</div>

				<hr className='border-t border-gray-200 mb-6' />

				<div className='grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8'>
					{features.map((feature, index) => (
						<div
							key={index}
							className='bg-zinc-900 text-white p-8 rounded-xl flex flex-col'
						>
							<div className='w-14 h-14 bg-zinc-700 rounded-full flex items-center justify-center mb-5'>
								{feature.icon}
							</div>
							<h3 className='text-xl sm:text-2xl font-semibold mb-3 font-montserrat'>
								{feature.title}
							</h3>
							<p className='text-gray-400 text-base font-sans'>
								{feature.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default VirtualShoppingBanner;
