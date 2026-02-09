import React from 'react';
import { motion } from 'framer-motion';
import { image, title } from 'framer-motion/client';

const projects = [
    {
        id: 1,
        title: "Aethereal Commerce",
        category: "E-commerce Front-end",
        image: "/images/project1.png",
        description: "A minimal, high-performance fashion store built with Next.js and Shopify styling."
    },
    {
        id: 2,
        title: "andriod app testing",
        category: "external testing",
        image: "/image/project2.png",
        description: "we ensure the google play console policy of 14 testers."
    },
    {
        id: 3,
        title: "Portfolio 2024",
        category: "Immersive Web",
        image: "/images/project3.png",
        description: "3D portfolio featuring interactive WebGL experiments."
    },
];

function ProjectCard({ project }) {
    return (
        <motion.div
            className="group relative h-[400px] w-full bg-gray-900 rounded-3xl overflow-hidden border border-white/10 cursor-pointer"
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <div className="absolute inset-0 bg-gray-800 overflow-hidden">
                <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 flex flex-col justify-end">
                <motion.div
                    className="bg-black/20 backdrop-blur-md p-6 rounded-2xl border border-white/5"
                >
                    <motion.h3
                        className="text-2xl font-bold text-white mb-2"
                    >
                        {project.title}
                    </motion.h3>
                    <motion.p
                        className="text-cyan-400 font-mono text-xs mb-3 uppercase tracking-wider"
                    >
                        {project.category}
                    </motion.p>
                    <motion.p
                        className="text-gray-300 text-sm opacity-0 h-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden"
                    >
                        {project.description}
                    </motion.p>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default function Projects() {
    return (
        <section id="projects" className="bg-[#0A0A0A] py-12 md:py-24 relative z-10">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">SELECTED <span className="text-cyan-500">WORKS</span></h2>
                    <p className="text-gray-400 max-w-lg text-lg">A curated selection of projects that demonstrate my passion for building high-quality web experiences.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((p) => <ProjectCard key={p.id} project={p} />)}

                    {/* "See All" generic card */}
                    <motion.div
                        className="h-[400px] w-full flex items-center justify-center border border-dashed border-white/20 rounded-3xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
                        whileHover={{ y: -5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <h3 className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">See Archive &rarr;</h3>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
