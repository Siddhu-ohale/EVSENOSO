"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Award } from "lucide-react";

const reasons = [
    { title: "High Precision", desc: "Our sensors offer industry-leading accuracy for critical operations.", icon: Zap },
    { title: "Built for Durability", desc: "Designed to withstand extreme temperatures, vibrations, and humidity.", icon: ShieldCheck },
    { title: "Expert Support", desc: "Our engineers provide end-to-end technical guidance for integration.", icon: Award },
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        {/* Image stack effect */}
                        <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
                                alt="Engineering Team"
                                width={600}
                                height={700}
                                className="w-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary/10 -z-0"></div>
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 -z-0"></div>

                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="absolute -bottom-6 -left-6 bg-secondary p-8 text-white z-20 shadow-xl"
                        >
                            <div className="text-4xl font-bold mb-1">15+</div>
                            <div className="text-xs font-bold uppercase tracking-widest opacity-80">Years of Engineering Excellence</div>
                        </motion.div>
                    </div>

                    <div className="space-y-10">
                        <div>
                            <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Why Choose Us</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                                Reliability & Innovation in <span className="text-secondary">Every Component</span>
                            </h2>
                            <p className="text-gray-500 leading-relaxed text-lg">
                                We don&apos;t just sell products; we deliver engineering certainty. Our solutions are tested in the most rigorous environments to ensure your operations never stop.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-8">
                            {reasons.map((reason, idx) => (
                                <div key={idx} className="flex gap-6 group">
                                    <div className="w-14 h-14 bg-bg-light rounded-full flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <reason.icon size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-primary mb-2 uppercase tracking-tight">{reason.title}</h4>
                                        <p className="text-gray-500 text-sm leading-relaxed">{reason.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
