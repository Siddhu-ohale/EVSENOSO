"use client";

import React from "react";
import PageHeader from "@/components/PageHeader";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

const ContactPage = () => {
    return (
        <>
            <PageHeader
                title="Contact Us"
                subtitle="Get in touch with our engineering team for inquiries, support or quotes."
            />

            <section className="py-24 bg-bg-light">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Contact Info Cards */}
                        <div className="lg:col-span-5 space-y-6">
                            <div className="bg-white p-8 border border-gray-100 shadow-sm flex items-start gap-6 group hover:border-secondary transition-colors">
                                <div className="w-14 h-14 bg-bg-light rounded-sm flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-2 uppercase tracking-tight">Our Headquarters</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        123 Industrial Phase II, Technology Park,<br />Bengaluru, India 560001
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-8 border border-gray-100 shadow-sm flex items-start gap-6 group hover:border-secondary transition-colors">
                                <div className="w-14 h-14 bg-bg-light rounded-sm flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-2 uppercase tracking-tight">Call Us Direct</h4>
                                    <p className="text-gray-500 font-bold">+91 80 4567 8900</p>
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-widest mt-1">Mon - Sat: 9:00 AM - 6:00 PM</p>
                                </div>
                            </div>

                            <div className="bg-white p-8 border border-gray-100 shadow-sm flex items-start gap-6 group hover:border-secondary transition-colors">
                                <div className="w-14 h-14 bg-bg-light rounded-sm flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-2 uppercase tracking-tight">Email Support</h4>
                                    <p className="text-gray-500 font-bold">info@evsenso.com</p>
                                    <p className="text-gray-400 text-[10px] font-medium uppercase tracking-widest mt-1">Response within 24 hours</p>
                                </div>
                            </div>

                            <div className="bg-primary p-10 text-white rounded-sm mt-12 relative overflow-hidden group">
                                <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                                <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter relative z-10">Quick Support</h3>
                                <p className="text-gray-400 text-sm mb-8 relative z-10">Prefer messaging? Chat with us on WhatsApp for faster response times regarding product specs.</p>
                                <a
                                    href="#"
                                    className="bg-secondary text-white px-8 py-3 rounded-sm font-bold uppercase tracking-widest text-xs inline-flex items-center hover:bg-orange-600 transition-colors relative z-10"
                                >
                                    <MessageSquare size={16} className="mr-2" />
                                    WhatsApp Us
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-7 bg-white p-10 md:p-16 border border-gray-100 shadow-2xl">
                            <div className="mb-12">
                                <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-2 block">Send Message</span>
                                <h2 className="text-3xl font-bold text-primary uppercase tracking-tight">Get a <span className="text-secondary">Quote</span></h2>
                            </div>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. John Doe"
                                            className="w-full bg-bg-light border border-gray-100 px-6 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="e.g. john@company.com"
                                            className="w-full bg-bg-light border border-gray-100 px-6 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Company</label>
                                        <input
                                            type="text"
                                            placeholder="Company Name"
                                            className="w-full bg-bg-light border border-gray-100 px-6 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Project Type</label>
                                        <select className="w-full bg-bg-light border border-gray-100 px-6 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm appearance-none cursor-pointer">
                                            <option>Instrumentation</option>
                                            <option>Embedded Systems</option>
                                            <option>Automation</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Message</label>
                                    <textarea
                                        rows={6}
                                        placeholder="Describe your requirements..."
                                        className="w-full bg-bg-light border border-gray-100 px-6 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary text-white py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-sm hover:bg-secondary transition-all flex items-center justify-center shadow-xl shadow-gray-200"
                                >
                                    <Send size={18} className="mr-3" />
                                    Submit Inquiry
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="h-[500px] w-full bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-700">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest bg-gray-100 cursor-help">
                    <div className="text-center">
                        <MapPin size={48} className="mx-auto mb-4 text-secondary" />
                        Interactive Map Placeholder
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactPage;
