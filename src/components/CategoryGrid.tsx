"use client";

import React from "react";
import { motion } from "framer-motion";
import { Radio, Database, Cpu, Battery, MapPin } from "lucide-react";

const categories = [
    { name: "Sensor", icon: Radio, count: "120+ Products" },
    { name: "Data Logger", icon: Database, count: "45+ Products" },
    { name: "Embedded Systems", icon: Cpu, count: "30+ Solutions" },
    { name: "Power Supply", icon: Battery, count: "15+ Products" },
    { name: "GPS", icon: MapPin, count: "25+ Products" },
];

const CategoryGrid = () => {
    return (
        <section className="py-24 bg-bg-light">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Product Catalog</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4 leading-tight">
                            Explore Our <span className="text-secondary">Industrial</span> Solutions
                        </h2>
                        <p className="text-gray-500">We provide high-precision instrumentation designed to withstand the most demanding industrial environments and performance requirements.</p>
                    </div>
                    <button className="text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors transition-all whitespace-nowrap">
                        View All Categories
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 border border-gray-100 shadow-sm flex flex-col items-center text-center group cursor-pointer transition-all hover:shadow-xl hover:shadow-gray-200"
                        >
                            <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-primary mb-6 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                                <cat.icon size={28} />
                            </div>
                            <h4 className="text-lg font-bold text-primary mb-1 uppercase tracking-tight">{cat.name}</h4>
                            <span className="text-xs text-secondary font-semibold">{cat.count}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryGrid;
