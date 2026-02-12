"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageSquare, Phone } from "lucide-react";

const CTASection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="bg-primary rounded-sm p-12 md:p-20 relative overflow-hidden shadow-2xl">
                    {/* Industrial pattern background */}
                    <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl text-center lg:text-left">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight leading-tight">
                                Ready to optimize your <span className="text-secondary text-nowrap">industrial process?</span>
                            </h2>
                            <p className="text-gray-400 text-lg">
                                Contact our engineering team today for a custom consultation or a quick quote on our instrumentations.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 shrink-0">
                            <Link
                                href="/contact"
                                className="bg-secondary text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-orange-600 transition-all flex items-center justify-center shadow-xl shadow-orange-500/20"
                            >
                                Get a Quote
                            </Link>
                            <a
                                href="https://wa.me/918045678900"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white/5 border border-white/20 text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all flex items-center justify-center backdrop-blur-sm"
                            >
                                <MessageSquare className="mr-2" size={20} />
                                WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Bottom Floating Phone Number */}
                    <div className="absolute -bottom-10 -right-10 opacity-10">
                        <Phone size={300} className="text-white" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
