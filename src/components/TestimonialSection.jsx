import {
	RiArrowLeftLine,
	RiArrowRightLine,
	RiDoubleQuotesL,
	RiDoubleQuotesR,
} from "@remixicon/react";
import React, { useState } from "react";

const testimonialsData = [
	{
		quote:
			"It feels like stepping into the future. I explored products in 3D and felt completely immersed.",
		name: "Alex Johnson",
		image:
			"https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
	},
	{
		quote:
			"The collaborative VR space revolutionized our team meetings. Productivity has never been higher.",
		name: "Samantha Lee",
		image:
			"https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
	},
	{
		quote:
			"A truly groundbreaking platform for virtual showcases. Our engagement rates have skyrocketed.",
		name: "David Chen",
		image:
			"https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
	},
];

const TestimonialSection = () => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const handlePrev = () => {
		const isFirst = currentIndex === 0;
		const newIndex = isFirst ? testimonialsData.length - 1 : currentIndex - 1;
		setCurrentIndex(newIndex);
	};

	const handleNext = () => {
		const isLast = currentIndex === testimonialsData.length - 1;
		const newIndex = isLast ? 0 : currentIndex + 1;
		setCurrentIndex(newIndex);
	};

	const activeTestimonial = testimonialsData[currentIndex];

	return (
		<div className='bg-zinc-900 w-full min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans'>
			<div className='bg-white rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-12 max-w-6xl w-full'>
				<header className='grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4 mb-10 lg:mb-16'>
					<h2 className='text-5xl sm:text-5xl lg:text-6xl font-extrabold text-black !leading-tight uppercase col-span-1 font-montserrat'>
						OUR CUSTOMER TESTIMONIALS
					</h2>
					<p className='text-gray-600 self-center text-sm sm:text-base col-span-1 lg:pl-10 font-sans'>
						The VR Experience transformed our training programs completely. Real
						feedback from pioneers exploring the future of virtual reality.
					</p>
				</header>

				<div className='flex gap-8 lg:gap-12 items-stretch'>
					<div
						className='w-1/3 flex-shrink-0 bg-cover bg-center rounded-xl shadow-lg'
						style={{ backgroundImage: `url(${activeTestimonial.image})` }}
					></div>

					<div className='w-2/3 flex flex-col justify-center py-4'>
						<div className='relative'>
							<RiDoubleQuotesL size={48} className='text-black' />
							<blockquote className='text-2xl sm:text-3xl lg:text-4xl font-medium text-black pl-8 relative z-10 font-sans'>
								{activeTestimonial.quote}
							</blockquote>
							<RiDoubleQuotesR size={48} className='block ml-auto' />
						</div>
					</div>
				</div>

				<footer className='mt-10 pt-4 flex w-full justify-between'>
					<div className='flex items-center gap-4 w-full justify-between'>
						<button
							onClick={handlePrev}
							className='p-3 rounded-full text-black hover:bg-gray-100 transition-colors duration-200'
							aria-label='Previous testimonial'
						>
							<RiArrowLeftLine size={24} />
						</button>
						<button
							onClick={handleNext}
							className='p-3 rounded-full text-black hover:bg-gray-100 transition-colors duration-200'
							aria-label='Next testimonial'
						>
							<RiArrowRightLine size={24} />
						</button>
					</div>
				</footer>
			</div>
		</div>
	);
};

export default TestimonialSection;
