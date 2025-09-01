import { RiCloseFill, RiShining2Fill } from "@remixicon/react";
import React, { useState } from "react";

const faqData = [
	{
		question: "What Services Does Your Agency Offer?",
		answer:
			"Our agency provides a range of services to meet your business needs, including custom software solutions, graphic design, web development, and digital marketing. We specialize in creating high-quality, user-friendly, and visually appealing products that enhance efficiency and drive growth.",
	},
	{
		question: "How Do You Ensure The Quality Of Your Work?",
		answer:
			"We ensure quality through a rigorous process of planning, peer reviews, continuous testing, and client feedback at every stage. Our experienced team follows industry best practices to deliver robust and reliable solutions.",
	},
	{
		question: "How Do You Handle Project Revisions Or Changes?",
		answer:
			"We use an agile development approach, which allows for flexibility and changes. We have structured revision rounds where you can provide feedback. For any significant changes outside the initial scope, we discuss the impact and agree on a path forward together.",
	},
	{
		question: "What If I'm Not Satisfied With The Final Result?",
		answer:
			"Our ultimate goal is your satisfaction. If the final result doesn't meet the agreed-upon requirements, we will work closely with you to make the necessary adjustments. We offer post-launch support to ensure everything runs smoothly.",
	},
];

const FaqSection = () => {
	const [openIndex, setOpenIndex] = useState(0);

	const handleToggle = (index) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<div className='bg-zinc-900 text-white min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans'>
			<div className='w-full max-w-3xl mx-auto'>
				<h2 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-10 sm:mb-12 font-montserrat'>
					Frequently Asked Questions
				</h2>

				<div className='space-y-4'>
					{faqData.map((item, index) => (
						<div
							key={index}
							className={`rounded-xl transition-all duration-300 ${
								openIndex === index
									? "bg-white text-black shadow-2xl"
									: "bg-zinc-800 text-white"
							}`}
						>
							<button
								onClick={() => handleToggle(index)}
								className='w-full flex justify-between items-center text-left p-5 sm:p-6'
							>
								<span className='text-lg font-semibold font-montserrat'>
									{item.question}
								</span>
								{openIndex === index ? (
									<RiCloseFill size={24} className='flex-shrink-0' />
								) : (
									<RiShining2Fill size={24} className='flex-shrink-0' />
								)}
							</button>

							<div
								className={`overflow-hidden transition-all duration-500 ease-in-out ${
									openIndex === index ? "max-h-screen" : "max-h-0"
								}`}
							>
								<p className='text-gray-600 px-5 sm:px-6 pb-5 font-sans'>
									{item.answer}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default FaqSection;
