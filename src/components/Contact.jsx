import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, MessageSquare, Loader2 } from 'lucide-react';

export default function Contact() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage('');

        const formData = new FormData();
        formData.append("access_key", import.meta.env.VITE_WEB3_FORMS_ACCESS_KEY); // Create your Access Key from web3forms.com
        formData.append("name", formState.name);
        formData.append("email", formState.email);
        formData.append("message", formState.message);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setIsSubmitted(true);
                setFormState({ name: '', email: '', message: '' });
                setTimeout(() => setIsSubmitted(false), 5000);
            } else {
                console.error("Form submission error:", data);
                setErrorMessage(data.message || "Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Network error:", error);
            setErrorMessage("Failed to send message. Please check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="py-24 px-4 md:px-12 relative z-10">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center md:text-left"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
                        LET'S <span className="text-cyan-500">CONNECT</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-lg relative z-20">
                        Have a project in mind or just want to chat? Fill out the form below and I'll get back to you as soon as possible.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Contact Info / Decor */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="w-full md:w-1/3 space-y-8"
                    >
                        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-cyan-500/20" />

                            <h3 className="text-2xl font-bold text-white mb-2">Get in touch</h3>
                            <p className="text-gray-400 mb-6">
                                I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                            </p>

                            <div className="flex items-center gap-4 text-cyan-400 mb-2">
                                <div className="p-3 bg-cyan-500/10 rounded-full">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <span className="text-white font-medium">safyanaziz34@gmail.com</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="w-full md:w-2/3"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6 bg-gray-900/50 p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                            {/* Form Background Effects */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-linear-to-br from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none" />

                            <div className="relative group">
                                <User className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-gray-600"
                                />
                            </div>

                            <div className="relative group">
                                <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your Email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-gray-600"
                                />
                            </div>

                            <div className="relative group">
                                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                                <textarea
                                    name="message"
                                    placeholder="Your Message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-gray-600 resize-none"
                                />
                            </div>

                            {errorMessage && (
                                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                                    {errorMessage}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-linear-to-r from-cyan-600 to-cyan-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed group relative overflow-hidden"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Sending...
                                    </>
                                ) : isSubmitted ? (
                                    <>
                                        <div className="absolute inset-0 bg-green-500 flex items-center justify-center transition-all">
                                            <span>Message Sent!</span>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
