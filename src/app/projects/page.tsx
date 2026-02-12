"use client";

import React from "react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import Image from "next/image";
import { ExternalLink, Tag } from "lucide-react";

const projects = [
    {
        title: "Smart Grid Monitoring",
        category: "Automation",
        client: "PowerGen India",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Automated Assembly Line",
        category: "Embedded Systems",
        client: "AutoMaster Ltd",
        image: "https://images.unsplash.com/photo-1565515267483-1bc2d495932d?q=80&w=2024&auto=format&fit=crop"
    },
    {
        title: "Chemical Process Control",
        category: "Instrumentation",
        client: "ChemPure Solutions",
        image: "https://images.unsplash.com/photo-1532187863486-12e2a392e22c?q=80&w=2070&auto=format&fit=crop"
    }
];

const ProjectsPage = () => {
    return (
        <>
            <PageHeader
                title="Industrial Projects"
                subtitle="Exploring our track record of engineering excellence and successful deployments."
            />

            <section className="py-24 bg-bg-light">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, idx) => (
                            <div key={idx} className="bg-white border border-gray-100 shadow-sm group overflow-hidden flex flex-col">
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <button className="bg-secondary text-white p-4 rounded-full shadow-xl">
                                            <ExternalLink size={24} />
                                        </button>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <span className="flex items-center text-secondary text-xs font-bold uppercase tracking-[0.2em] mb-4">
                                        <Tag size={12} className="mr-2" />
                                        {project.category}
                                    </span>
                                    <h3 className="text-2xl font-bold text-primary mb-4 uppercase tracking-tight group-hover:text-secondary transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex justify-between items-center text-gray-400 text-sm font-medium pt-6 border-t border-gray-50">
                                        <span>Client: <span className="text-primary font-bold">{project.client}</span></span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
};

export default ProjectsPage;
