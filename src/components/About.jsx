import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Github, Linkedin, ExternalLink, Code2, Terminal, Facebook, Mail } from 'lucide-react';

function TimeCard() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 md:col-span-1 bg-gray-900/50 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex flex-col justify-between relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-cyan-500/20 transition-all duration-500" />

            <div className="flex justify-between items-start relative z-10">
                <div className="p-2 bg-white/5 rounded-full group-hover:bg-white/10 transition-colors">
                    <Clock className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">GMT-5</span>
            </div>
            <div className="relative z-10 mt-8">
                <h3 className="text-3xl font-bold text-white tabular-nums tracking-tight">
                    {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </h3>
                <p className="text-gray-400 mt-1 flex items-center gap-1.5 text-xs font-medium">
                    <MapPin className="w-3.5 h-3.5" /> Islamabad, Pakistan
                </p>
            </div>
        </motion.div>
    );
}

function TechStackCard() {
    const techs = ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Three.js", "GraphQL","cpp","app testing","python","web flow"];
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 md:col-span-2 bg-gray-900/50 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex flex-col justify-between group overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-purple-400" /> Current Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                    {techs.map(tech => (
                        <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 group-hover:border-white/20 group-hover:text-white transition-all duration-300">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
            <div className="relative z-10 mt-6">
                <p className="text-sm text-gray-500 leading-relaxed">
                    Constantly exploring the cutting edge of web technologies. Currently diving deep into  AI agents.
                </p>
            </div>
        </motion.div>
    );
}

function GithubCard() {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 md:col-span-1 bg-[#0d1117] border border-white/10 p-6 rounded-3xl flex flex-col justify-between group relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />

            <div className="flex justify-between items-center relative z-10">
                <Github className="w-6 h-6 text-white" />
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
            </div>

            <div className="space-y-2 relative z-10 mt-4">
                <div className="flex gap-1">
                    {[...Array(7)].map((_, i) => (
                        <div key={i} className="flex-1 h-12 flex flex-col gap-1 justify-end">
                            {[...Array(5)].map((_, j) => (
                                <div
                                    key={j}
                                    className={`w-full h-full rounded-sm ${Math.random() > 0.5 ? 'bg-green-500/80' : 'bg-gray-800'}`}
                                    style={{ opacity: Math.random() > 0.3 ? 1 : 0.3 }}
                                />
                            ))}
                        </div>
                    ))}
                </div>
                <p className="text-xs text-gray-400 font-mono mt-2">10 contributions</p>
            </div>
        </motion.div>
    );
}

function BioCard() {
    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="col-span-1 md:col-span-2 row-span-2 bg-gradient-to-br from-gray-900 to-black border border-white/10 p-8 rounded-3xl flex flex-col relative overflow-hidden group"
        >
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700" />

            <div className="relative z-10 flex-1">
                <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
                <div className="space-y-4 text-gray-400 leading-relaxed">
                    <p>
                        I'm a passionate frontend engineer with a keen eye for design and motion.
                        I bridge the gap between design and engineering, ensuring every interaction feels polished and intentional.
                    </p>
                    <p>
                        I sit at the intersection of meticulous design and robust engineering. To me, frontend development isn't just about making things look pretty—it's about building scalable, high-performance interfaces that feel intuitive to the user.

                        With a deep obsession for micro-interactions and layout fluidly, I transform complex requirements into seamless digital journeys. I don't just write code; I craft the visual language of the web, ensuring that every pixel serves a purpose and every interaction delights.
                    </p>
                </div>
            </div>

            <div className="relative z-10 mt-8 flex gap-4">
                <a href="https://www.facebook.com/share/16jAkrHUbo/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all">
                    <Facebook className="w-5 h-5 text-gray-300" />
                </a>
                <a href="https://www.linkedin.com/in/safyan-aziz-5a29813a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all">
                    <Linkedin className="w-5 h-5 text-gray-300" />
                </a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=safyanaziz34@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors">
                    <Mail className="w-4 h-4" /> Contact Me
                </a>
            </div>
        </motion.div>
    )
}

function StatCard({ label, value, icon: Icon, color }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="col-span-1 bg-gray-900/50 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex flex-col justify-center items-center gap-2 group"
        >
            <div className={`p-3 rounded-full bg-opacity-10 ${color}`}>
                <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-').replace('/10', '')}`} />
            </div>
            <h4 className="text-2xl font-bold text-white">{value}</h4>
            <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
        </motion.div>
    )
}

export default function About() {
    return (
        <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative cursor-default">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
                    <BioCard />
                    <TimeCard />
                    <GithubCard />
                    <TechStackCard />
                    <StatCard label="Years Exp." value="1+" icon={Terminal} color="bg-orange-500/10 text-orange-400" />
                    <StatCard label="Projects" value="7" icon={Code2} color="bg-blue-500/10 text-blue-400" />
                </div>
            </motion.div>
        </section>
    );
}
