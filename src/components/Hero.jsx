import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

function MagneticButton({ children }) {
    const isHovered = useRef(false);
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const distanceX = clientX - centerX;
        const distanceY = clientY - centerY;

        if (isHovered.current) {
            x.set(distanceX * 0.3); // Magnetic pull strength
            y.set(distanceY * 0.3);
        }
    };

    const handleMouseLeave = () => {
        isHovered.current = false;
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            onMouseEnter={() => isHovered.current = true}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            className="group relative px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-medium overflow-hidden transition-colors hover:border-cyan-400/50 hover:bg-cyan-900/10"
        >
            <span className="relative z-10 group-hover:text-cyan-400 transition-colors duration-300 pointer-events-none">
                {children}
            </span>
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
        </motion.button>
    );
}

export default function Hero() {
    return (
        <section id="home" className="min-h-screen w-full relative flex items-center justify-center overflow-hidden bg-[#0A0A0A] pt-20 pb-10">
            {/* Decorative Gradients */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px]" />

            <div className="container mx-auto px-4 md:px-6 z-20 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2 text-left space-y-8 z-30 pointer-events-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h2 className="text-cyan-400 font-mono text-xs md:text-sm tracking-wider mb-4 border border-cyan-500/30 w-fit px-3 py-1 rounded-full uppercase">
                            Frontend Developer
                        </h2>
                        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-200 to-gray-600 leading-[1.1] pb-4">
                            Crafting <br />
                            <span className="italic font-serif text-gray-500">Digital</span> Art
                        </h1>
                    </motion.div>

                    <motion.p
                        className="text-gray-400 text-base md:text-xl max-w-lg leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        I build accessible, pixel-perfect, performant, and sophisticated web experiences.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <MagneticButton>View Projects</MagneticButton>
                    </motion.div>
                </div>

                <motion.div
                    className="md:w-1/2 w-full flex justify-center md:justify-end relative z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className="relative w-full max-w-[300px] aspect-[3/4] md:w-[356px] md:h-[496px] group">
                        {/* Animated Glow Border */}
                        <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-400 via-purple-500 to-cyan-400 rounded-[2.5rem] blur opacity-50 group-hover:opacity-80 transition duration-1000 animate-pulse" />

                        {/* Image Container */}
                        <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden border-2 border-white/10 bg-gray-900 shadow-2xl">
                            <img
                                src="/images/download.jpeg"
                                alt="Profile"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-110 transition-all duration-700 ease-in-out"
                            />
                            {/* Inner shadow/overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            className="absolute -bottom-6 -left-6 bg-gray-900/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-3"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-white font-medium text-sm">Open to work</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
