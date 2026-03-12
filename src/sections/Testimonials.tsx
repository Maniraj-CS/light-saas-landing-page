import avatar1 from "@/assets/avatar-1.png";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import avatar5 from "@/assets/avatar-5.png";
import avatar6 from "@/assets/avatar-6.png";
import avatar7 from "@/assets/avatar-7.png";
import avatar8 from "@/assets/avatar-8.png";
import avatar9 from "@/assets/avatar-9.png";
import Image from "next/image";
import { motion } from "framer-motion";
import React from "react";

const testimonials = [
	{
		text: "As a seasoned designer always on the lookout for innovative tools, Framer.com instantly grabbed my attention.",
		imageSrc: avatar1.src,
		name: "Jamie Rivera",
		username: "@jamietechguru00",
	},
	{
		text: "Our team's productivity has skyrocketed since we started using this tool. ",
		imageSrc: avatar2.src,
		name: "Josh Smith",
		username: "@jjsmith",
	},
	{
		text: "This app has completely transformed how I manage my projects and deadlines.",
		imageSrc: avatar3.src,
		name: "Morgan Lee",
		username: "@morganleewhiz",
	},
	{
		text: "I was amazed at how quickly we were able to integrate this app into our workflow.",
		imageSrc: avatar4.src,
		name: "Casey Jordan",
		username: "@caseyj",
	},
	{
		text: "Planning and executing events has never been easier. This app helps me keep track of all the moving parts, ensuring nothing slips through the cracks.",
		imageSrc: avatar5.src,
		name: "Taylor Kim",
		username: "@taylorkimm",
	},
	{
		text: "The customizability and integration capabilities of this app are top-notch.",
		imageSrc: avatar6.src,
		name: "Riley Smith",
		username: "@rileysmith1",
	},
	{
		text: "Adopting this app for our team has streamlined our project management and improved communication across the board.",
		imageSrc: avatar7.src,
		name: "Jordan Patels",
		username: "@jpatelsdesign",
	},
	{
		text: "With this app, we can easily assign tasks, track progress, and manage documents all in one place.",
		imageSrc: avatar8.src,
		name: "Sam Dawson",
		username: "@dawsontechtips",
	},
	{
		text: "Its user-friendly interface and robust features support our diverse needs.",
		imageSrc: avatar9.src,
		name: "Casey Harper",
		username: "@casey09",
	},
];

const firstColume = testimonials.slice(0, 3);
const secondColume = testimonials.slice(3, 6);
const thirdColume = testimonials.slice(6, 9);

export const Testimonials = () => {
	return <section className="py-24 bg-white overflow-x-clip">
		<div className="container">
			<div className="flex flex-col items-center max-w-[540px] mx-auto">
				<h2 className="tag">Version 2.0 is here</h2>
				<p className="text-center text-3xl md:text-[54px] md:leading-[60px] font-bold tracking-tighter
        bg-gradient-to-b from-black to-[#001E82] text-transparent bg-clip-text mt-6"
				>What our users say</p>
				<p className="text-center text-[20px] leading-[30px] text-[#010D3E] tracking-tight mt-6 mb-16">From intutive degine to poweful feature, our app has become
					an essential tool for users around the world.
				</p>
			</div>


			<div className="flex gap-6 justify-center">
				<div className="flex flex-col gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]
				max-h-[738px] overflow-hidden">

					<motion.div
						animate={{
							translateY: "-50%"
						}}
						transition={{
							duration: 20,
							repeat: Infinity,
							ease: "linear",
							repeatType: "loop"
						}}
						className="flex flex-col gap-4 pb-4"
					>
						{
							[...new Array(2)].map((_, index) => (
								<React.Fragment key={index}>
									{
										firstColume.map((testimonial, index) => (
											<div
												className="card "
												key={index}
											>
												<h1>{testimonial.text}</h1>
												<div className="flex items-center gap-2 mt-5">
													<Image
														src={testimonial.imageSrc}
														alt={testimonial.name}
														width={20}
														height={20}
														className="w-10 h-10 rounded-full " />
													<div className="flex flex-col ">
														<h1 className="font-medium tracking-tight leading-5">{testimonial.name}</h1>
														<h1 className="leading-5 tracking-tight">{testimonial.username}</h1>
													</div>
												</div>
											</div>
										))
									}
								</React.Fragment>
							))
						}
					</motion.div>

				</div>
				<div className="hidden md:flex flex-col gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]
					max-h-[738px] overflow-hidden">
					<motion.div
					animate={{
							translateY: "-50%"
						}}
						transition={{
							duration: 10,
							repeat: Infinity,
							ease: "linear",
							repeatType: "loop"
						}}
						className="flex flex-col gap-4 pb-4 "
					>
						{
						[...new Array(2)].map((_, index) => (
							<React.Fragment key={index}>
								{
									secondColume.map((testimonial, index) => (
										<div
											className="card"
											key={index}>
											<h1>{testimonial.text}</h1>
											<div className="flex items-center gap-2 mt-5">
												<Image
													src={testimonial.imageSrc}
													alt={testimonial.name}
													width={20}
													height={20}
													className="w-10 h-10 rounded-full " />
												<div className="flex flex-col ">
													<h1 className="font-medium tracking-tight leading-5">{testimonial.name}</h1>
													<h1 className="leading-5 tracking-tight">{testimonial.username}</h1>
												</div>
											</div>
										</div>
									))
								}
							</React.Fragment>
						))
					}
					</motion.div>

				</div>
				<div
					className="hidden lg:flex flex-col gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]
						max-h-[738px] overflow-hidden">
					<motion.div
					animate={{
							translateY: "-50%"
						}}
						transition={{
							duration: 15,
							repeat: Infinity,
							ease: "linear",
							repeatType: "loop"
						}}
							className="flex flex-col gap-4 pb-4"
					>
						{
						[...new Array(2)].map((_, index) => (
							<React.Fragment key={index}>
								{
									thirdColume.map((testimonial, index) => (
										<div
											className="card"
											key={index}>
											<h1>{testimonial.text}</h1>
											<div className="flex items-center gap-2 mt-5">
												<Image
													src={testimonial.imageSrc}
													alt={testimonial.name}
													width={20}
													height={20}
													className="w-10 h-10 rounded-full " />
												<div className="flex flex-col ">
													<h1 className="font-medium tracking-tight leading-5">{testimonial.name}</h1>
													<h1 className="leading-5 tracking-tight">{testimonial.username}</h1>
												</div>
											</div>
										</div>
									))
								}
							</React.Fragment>
						))
					}
					</motion.div>
				</div>
			</div>
		</div>
	</section>;
};
