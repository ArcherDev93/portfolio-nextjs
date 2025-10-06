"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl"; // Import useTranslations
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const LiquidEther = dynamic(() => import("@/components/ReactBits/LiquidEther"), {
	ssr: false,
	loading: () => <div className="w-full h-[300px]" />,
});

export function Hero() {
	const t = useTranslations("Index");

	// Animation variants for staggered blur fade-in
	const containerVariants = {
		hidden: {},
		show: {
			transition: {
				staggerChildren: 0.25,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, filter: "blur(16px)", y: 40 },
		show: {
			opacity: 1,
			filter: "blur(0px)",
			y: 0,
			transition: { duration: 0.8, ease: [0.4, 0.2, 0.2, 1] },
		},
	};

	// Image should slide in from the left after the right-side text motion finishes.
	// The text has two children staggered by 0.25s and each child animates ~0.8s,
	// so add a small buffer and delay the image start accordingly (~1.15s).
	const imageVariants = {
		hidden: { opacity: 0, x: -20, filter: "blur(40px)" },
		show: {
			opacity: 1,
			x: 0,
			filter: "blur(0px)",
			transition: { duration: 0.9, ease: [0.4, 0.2, 0.2, 1], delay: 1.15 },
		},
	};

	return (
		<section
			id="Hero"
			className="min-h-auto pt-20 pb-10 lg:py-0 lg:h-screen bg-transparentbg-contain bg-no-repeat bg-left flex flex-col items-center justify-center relative"
		>
			<LiquidEther
				colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
				mouseForce={20}
				cursorSize={60}
				isViscous={false}
				viscous={30}
				iterationsViscous={12}
				iterationsPoisson={12}
				resolution={0.35}
				isBounce={false}
				autoDemo={true}
				autoSpeed={0.5}
				autoIntensity={1.0}
				takeoverDuration={0.25}
				autoResumeDelay={3000}
				autoRampDuration={0.6}
			/>
			<div className="container mx-auto px-4 absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
				<div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 lg:gap-12">
					{/* Image goes last on mobile, side-by-side on desktop */}
					<motion.div
						className="imageWrapper w-full flex justify-center lg:justify-end"
						variants={imageVariants}
						initial="hidden"
						animate="show"
					>
						<Image
							src="/images/alfredo_portrait_t.png"
							alt="Portfolio Next.js Preview"
							width={600}
							height={600}
							priority
							className="opacity-80 hover:opacity-100 transition-opacity duration-500"
						/>
					</motion.div>

					{/* Text content with motion */}
					<motion.div
						className="flex flex-col items-center lg:items-start sm:justify-start justify-center text-center lg:text-left w-full"
						variants={containerVariants}
						initial="hidden"
						animate="show"
					>
						<motion.h1
							variants={itemVariants}
							className="font-heading justify-center lg:justify-start text-4xl md:text-5xl lg:text-7xl font-bold mt-6 mb-6 leading-tight bg-clip-text text-transparent"
							style={{
								backgroundImage:
									"radial-gradient(circle at 30% 30%, #4dfcfc 0%, #a5b4fc 60%, #f472b6 100%)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
							}}
						>
							{t("description")}
						</motion.h1>

						<motion.div variants={itemVariants}>
							<Link href="/search">
								<Button
									size="lg"
									className="rounded-full rounded-tl-none h-14 px-12 bg-indigo-600 text-white text-lg sm:text-xl hover:bg-violet-600 transition-colors "
								>
									{t("heroButton")}
									<div></div>
								</Button>
							</Link>
						</motion.div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
