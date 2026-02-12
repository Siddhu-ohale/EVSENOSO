"use client";

import React from "react";
import { motion } from "framer-motion";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backgroundImage?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    subtitle,
    backgroundImage = "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=2070&auto=format&fit=crop"
}) => {
    return (
        <section className="relative pt-44 pb-32 overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${backgroundImage}')` }}
            >
                <div className="absolute inset-0 bg-primary/90"></div>
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tight">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-gray-400 text-lg md:text-xl font-medium">
                            {subtitle}
                        </p>
                    )}

                    <div className="w-20 h-1.5 bg-secondary mx-auto mt-8"></div>
                </motion.div>
            </div>

            {/* Bottom decorative shape */}
            <div className="absolute bottom-0 left-0 w-full h-16 bg-bg-light clip-path-slant"></div>
        </section>
    );
};

export default PageHeader;
