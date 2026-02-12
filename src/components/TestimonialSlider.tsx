"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
    {
        name: "Arjun Mehta",
        role: "Plant Manager, Reliance Industries",
        content: "Evsenso's pressure sensors have been a game-changer for our B3 unit. The reliability in high-temperature conditions is unmatched by any of our previous suppliers.",
        rating: 5
    },
    {
        name: "Dr. Linda Wright",
        role: "Senior Researcher, TechGlobal Lab",
        content: "The DL-X1 data logger provided us with the precision we needed for our environmental impact study. Their technical support was proactive and incredibly helpful throughout.",
        rating: 5
    },
    {
        name: "Vikram Singh",
        role: "CTO, AutoParts Corp",
        content: "Customized embedded solutions from Evsenso allowed us to integrate legacy machines into our new smart factory network seamlessly. Highly recommend for any engineering team.",
        rating: 4
    }
];

const TestimonialSlider = () => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-24 bg-bg-light relative overflow-hidden">
            <div className="absolute top-0 right-0 p-20 opacity-5">
                <Quote size={300} className="text-primary" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Testimonials</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                        What Our <span className="text-secondary">Clients</span> Say
                    </h2>
                </div>

                <div className="max-w-4xl mx-auto relative px-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white p-12 md:p-16 border border-gray-100 shadow-xl relative"
                        >
                            <div className="absolute -top-6 left-12 w-12 h-12 bg-secondary flex items-center justify-center text-white shadow-lg">
                                <Quote size={20} />
                            </div>

                            <div className="flex mb-6">
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className={i < testimonials[current].rating ? "text-orange-400 fill-current" : "text-gray-300"}
                                    />
                                ))}
                            </div>

                            <p className="text-xl md:text-2xl text-gray-600 italic leading-relaxed mb-8">
                                &quot;{testimonials[current].content}&quot;
                            </p>

                            <div>
                                <h4 className="text-xl font-bold text-primary mb-1 uppercase tracking-tight">
                                    {testimonials[current].name}
                                </h4>
                                <p className="text-secondary text-sm font-bold uppercase tracking-wider">
                                    {testimonials[current].role}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-center mt-12 gap-4">
                        <button
                            onClick={prev}
                            className="w-12 h-12 border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={next}
                            className="w-12 h-12 border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialSlider;
