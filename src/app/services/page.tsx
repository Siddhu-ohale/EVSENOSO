"use client";

import React from "react";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import WhyChooseUs from "@/components/WhyChooseUs";
import { services } from "@/data/services";

const ServicesPage = () => {
    return (
        <>
            <PageHeader
                title="Our Services"
                subtitle="End-to-end industrial engineering and automation solutions."
            />

            <section className="py-24 bg-bg-light">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6 uppercase tracking-tight">
                            What We <span className="text-secondary">Provide</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            We combine deep technical expertise with years of industry experience to deliver reliable, high-performance engineering services tailored to your specific needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {services.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-primary text-white overflow-hidden relative">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Process</span>
                            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                                From Design to <span className="text-secondary text-nowrap">Production</span>
                            </h2>
                            <div className="space-y-8">
                                {[
                                    { title: "Consultation", desc: "We start by understanding your specific operational challenges and requirements." },
                                    { title: "Prototype Development", desc: "Our engineers create custom hardware and software prototypes for testing." },
                                    { title: "Rigorous Testing", desc: "Every component undergoes extreme stress tests in simulated environments." },
                                    { title: "Full Deployment", desc: "We provide on-site support for seamless integration into your existing systems." }
                                ].map((step, idx) => (
                                    <div key={idx} className="flex gap-6">
                                        <div className="text-4xl font-black opacity-20 text-white shrink-0">0{idx + 1}</div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{step.title}</h4>
                                            <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/5 p-12 rounded-sm border border-white/10 relative">
                            <div className="grid grid-cols-2 gap-8">
                                {[
                                    { label: "ISO Certified", value: "9001:2015" },
                                    { label: "Success Rate", value: "99.8%" },
                                    { label: "Design Patents", value: "18" },
                                    { label: "Uptime", value: "24/7" },
                                ].map((item, idx) => (
                                    <div key={idx} className="text-center p-6 border border-white/5 hover:bg-white/5 transition-colors">
                                        <div className="text-secondary text-3xl font-bold mb-2">{item.value}</div>
                                        <div className="text-gray-500 text-xs font-bold uppercase tracking-[0.1em]">{item.label}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 p-8 bg-secondary rounded-sm">
                                <h4 className="text-white font-bold text-xl mb-4 text-center">Need a custom solution?</h4>
                                <p className="text-white/80 text-sm mb-6 text-center">Speak directly with our senior engineer for a technical consultation.</p>
                                <div className="flex justify-center">
                                    <button className="bg-primary text-white px-8 py-3 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors">
                                        Book Call
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <WhyChooseUs />
            <CTASection />
        </>
    );
};

export default ServicesPage;
