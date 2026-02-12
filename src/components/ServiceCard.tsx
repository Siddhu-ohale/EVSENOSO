"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Cpu, Settings, Factory } from "lucide-react";
import { Service } from "@/data/services";

interface ServiceCardProps {
    service: Service;
}

const iconMap: { [key: string]: any } = {
    Activity,
    Cpu,
    Settings,
    Factory
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
    const IconComponent = iconMap[service.icon] || Activity;

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white p-8 border border-gray-100 shadow-sm relative group overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-secondary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>

            <div className="w-16 h-16 bg-bg-light rounded-sm flex items-center justify-center text-primary mb-8 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                <IconComponent size={32} />
            </div>

            <h3 className="text-2xl font-bold text-primary mb-4 uppercase tracking-tight">
                {service.title}
            </h3>
            <p className="text-gray-500 leading-relaxed mb-8">
                {service.description}
            </p>

            <button className="flex items-center text-xs font-bold uppercase tracking-[0.2em] text-primary group-hover:text-secondary transition-colors">
                Read More
                <ArrowRight size={16} className="ml-3 transition-transform group-hover:translate-x-2" />
            </button>

            {/* Background Decorative Icon */}
            <IconComponent
                size={120}
                className="absolute -bottom-6 -right-6 text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            />
        </motion.div>
    );
};

export default ServiceCard;
