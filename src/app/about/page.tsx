"use client";

import React from "react";
import PageHeader from "@/components/PageHeader";
import WhyChooseUs from "@/components/WhyChooseUs";
import StatsCounter from "@/components/StatsCounter";
import Image from "next/image";
import { Target, Lightbulb, Users } from "lucide-react";

const missionPoints = [
    {
        title: "Our Mission",
        desc: "To empower industries with precision-engineered solutions that drive efficiency and innovation in every process.",
        icon: Target
    },
    {
        title: "Our Vision",
        desc: "To be the global leader in industrial instrumentation, recognized for excellence, reliability, and technical prowess.",
        icon: Lightbulb
    },
    {
        title: "Our Team",
        desc: "A dedicated group of passionate engineers and designers committed to solving complex industrial challenges.",
        icon: Users
    }
];

const AboutPage = () => {
    return (
        <>
            <PageHeader
                title="About Our Company"
                subtitle="Dedicated to Precision, Driven by Engineering Excellence."
            />

            <section className="py-24 bg-bg-light">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
                        <div>
                            <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Story</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                                Two Decades of <span className="text-secondary">Engineering</span> Progress
                            </h2>
                            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                                <p>
                                    Founded in 2010, Evsenso started as a small consultancy firm specializing in embedded systems. Over the years, we have evolved into a full-scale industrial engineering powerhouse, delivering thousands of sensors and controllers worldwide.
                                </p>
                                <p>
                                    Today, we are proud to partner with some of the largest manufacturing units in India and around the globe, providing them with the &apos;brain&apos; that drives their automation.
                                </p>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="rounded-sm overflow-hidden shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
                                    alt="Factory Operation"
                                    width={600}
                                    height={500}
                                    className="w-full object-cover h-[400px]"
                                />
                            </div>
                            <div className="absolute -top-10 -right-10 w-40 h-40 border-10 border-secondary -z-10 opacity-20"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {missionPoints.map((point, idx) => (
                            <div key={idx} className="bg-white p-10 border border-gray-100 shadow-sm transition-all hover:shadow-lg group">
                                <div className="w-16 h-16 bg-bg-light rounded-sm flex items-center justify-center text-secondary mb-8 group-hover:bg-secondary group-hover:text-white transition-all">
                                    <point.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-primary mb-4 uppercase tracking-tight">{point.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{point.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <WhyChooseUs />

            <StatsCounter />

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Values</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-primary mb-12 leading-tight">
                        Built on <span className="text-secondary">Trust</span> & Integrity
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-12">
                        {["Quality First", "Innovation", "Client Success", "Sustainability"].map((val, idx) => (
                            <div key={idx}>
                                <div className="text-primary font-black text-6xl opacity-10 mb-[-30px]">{`0${idx + 1}`}</div>
                                <h4 className="text-xl font-bold text-primary uppercase relative z-10">{val}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutPage;
