"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')`,
                }}
            >
                <div className="absolute inset-0 bg-primary/80 backdrop-blur-[2px]"></div>
                {/* Animated Overlay Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 pb-24 md:pb-32">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block bg-secondary text-white px-4 py-1.5 rounded-sm text-xs font-bold uppercase tracking-[0.2em] mb-6 shadow-lg shadow-orange-500/20">
                            Precision Engineering Solutions
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]"
                    >
                        Delivering <span className="text-secondary">Reliability</span>, Power & Precision
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
                    >
                        At Evsenso, we specialize in advanced instrumentation, high-performance sensors, and custom embedded systems designed to excel in the most demanding industrial environments.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Link
                            href="/products"
                            className="bg-secondary text-white px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest flex items-center group transition-all hover:bg-orange-600 shadow-xl shadow-orange-500/20"
                        >
                            View Products
                            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                        </Link>
                        <Link
                            href="/contact"
                            className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest transition-all hover:bg-white/20 backdrop-blur-sm"
                        >
                            Get Quote
                        </Link>

                        <button className="flex items-center space-x-3 text-white font-bold text-sm uppercase tracking-widest ml-0 md:ml-6 group">
                            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-secondary transition-colors">
                                <Play className="text-white group-hover:text-secondary transition-colors fill-current" size={16} />
                            </div>
                            <span className="hidden sm:inline">Watch Video</span>
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Stats Preview Overlay for Desktop */}
            <div className="absolute bottom-0 right-0 hidden xl:grid grid-cols-3 bg-white shadow-2xl z-20 translate-y-1/2 overflow-hidden mx-auto container left-0">
                {[
                    { label: "Products Delivered", value: "2,500+" },
                    { label: "Global Clients", value: "450+" },
                    { label: "Awards Won", value: "12" },
                ].map((stat, idx) => (
                    <div key={idx} className="p-10 border-r border-gray-100 last:border-0 flex flex-col justify-center">
                        <span className="text-text-dark/40 text-xs font-bold uppercase tracking-widest mb-2">{stat.label}</span>
                        <span className="text-4xl font-bold text-primary">{stat.value}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HeroSection;
