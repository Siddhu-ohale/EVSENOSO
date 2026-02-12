"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
    { label: "Completed Projects", value: "850+" },
    { label: "Happy Clients", value: "420+" },
    { label: "Years Experience", value: "15" },
    { label: "Expert Engineers", value: "35+" },
];

const StatsCounter = () => {
    return (
        <section className="bg-primary py-20 relative overflow-hidden">
            {/* Decorative lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-px h-full bg-white"></div>
                <div className="absolute top-0 left-2/4 w-px h-full bg-white"></div>
                <div className="absolute top-0 left-3/4 w-px h-full bg-white"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <div className="text-secondary text-5xl md:text-6xl font-bold mb-4">
                                {stat.value}
                            </div>
                            <div className="text-gray-400 font-bold uppercase tracking-widest text-xs md:text-sm">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsCounter;
