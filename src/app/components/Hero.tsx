"use client"

// import AnimatedHeroText from "./AnimatedHero";
import Image from "next/image";
import "../styles/Hero.css";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative hero min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Top ECG Video */}
            {/* <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-30"
            >
                <source src="/assets/unwatermark_ecg_extended.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video> */}

            {/* Hero Content and Monitor */}
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-16 xl:gap-24 2xl:gap-36 w-full max-w-7xl">
                {/* Monitor 3D Scene */}
                <div className="flex-1 w-full flex justify-center lg:justify-start order-1 lg:order-1">
                    <div className="relative">
                        <Image
                            src="/assets/ecgmonitor.png"
                            alt="ECG Monitor"
                            width={400}
                            height={400}
                            className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] lg:w-[380px] lg:h-[380px] xl:w-[400px] xl:h-[400px] object-contain"
                            priority
                        />
                        {/* Add subtle glow effect on larger screens */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-full blur-3xl opacity-30 -z-10 hidden lg:block"></div>
                    </div>
                </div>

                {/* Text Card */}
                <div className="text-center lg:text-left rounded-xl p-4 sm:p-6 lg:p-8 xl:p-10 flex-1 order-2 lg:order-2 max-w-full lg:max-w-none">
                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            type: "spring",
                            stiffness: 120,
                            damping: 8
                        }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold leading-tight mb-4 sm:mb-6 text-white"
                    >
                        <motion.span
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.2,
                                type: "spring",
                                stiffness: 150,
                                damping: 7
                            }}
                            className="inline-block"
                        >
                            Visualize.
                        </motion.span>{" "}
                        <motion.span
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.6,
                                type: "spring",
                                stiffness: 150,
                                damping: 7
                            }}
                            className="inline-block"
                        >
                            Annotate.
                        </motion.span>{" "}
                        <motion.span
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 1,
                                type: "spring",
                                stiffness: 150,
                                damping: 7
                            }}
                            className="inline-block"
                        >
                            Collaborate.
                        </motion.span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                        className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-gray-200 mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                    >
                        Turn time-series data into insights with our powerful event marking and visualization tool.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4, duration: 0.6 }}
                        className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-3 sm:gap-4"
                    >
                        <a
                            target="_blank"
                            href="https://plotlyzt.com/dashboard"
                            className="button_demo hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto text-center"
                        >
                            Try the Demo
                        </a>
                        <a
                            href="#contact"
                            className="bg-white/10 border border-white/30 hover:bg-white/20 hover:border-white/50 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm w-full sm:w-auto text-center"
                        >
                            Get in Touch
                        </a>
                    </motion.div>

                    {/* Optional: Add feature highlights for larger screens */}
                    {/* <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.8, duration: 0.8 }}
                        className="hidden lg:flex items-center justify-start gap-6 mt-5"
                    >
                        <div className="flex items-center gap-2 text-gray-300">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm">Real-time Analysis</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                            <span className="text-sm">Cloud-based</span>
                        </div>
                    </motion.div> */}
                </div>
            </div>

            {/* Mobile-specific enhancements */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none lg:hidden"></div>
            
            {/* Decorative elements for larger screens */}
            <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-full blur-3xl opacity-50 hidden xl:block"></div>
            <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl opacity-50 hidden xl:block"></div>
        </section>
    );
}