"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowRight } from "lucide-react";

const Footer = () => {
    const pathname = usePathname();

    // Hide Footer on Login and Admin pages
    if (pathname === "/login" || pathname.startsWith("/admin")) {
        return null;
    }

    return (
        <footer className="bg-primary text-white">
            <div className="container mx-auto px-4 py-16 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Company Info */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">E</span>
                            </div>
                            <span className="text-2xl font-bold tracking-tighter">EVSENSO</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed max-w-sm">
                            Powering the future of industrial engineering through high-precision instrumentation, smart sensors, and innovative embedded solutions.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 uppercase tracking-wider relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-secondary"></span>
                        </h4>
                        <ul className="space-y-4">
                            {["About Us", "Our Services", "Product Catalog", "Projects", "Contact Us"].map((link) => (
                                <li key={link}>
                                    <Link href={`/${link.toLowerCase().replace(" ", "-")}`} className="text-gray-400 hover:text-white flex items-center group transition-colors">
                                        <ArrowRight size={14} className="mr-2 text-secondary opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 uppercase tracking-wider relative inline-block">
                            Contact Us
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-secondary"></span>
                        </h4>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4">
                                <MapPin className="text-secondary shrink-0 mt-1" size={20} />
                                <span className="text-gray-400">123 Industrial Phase II, Technology Park, Bengaluru, India 560001</span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Phone className="text-secondary shrink-0" size={20} />
                                <span className="text-gray-400">+91 80 4567 8900</span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Mail className="text-secondary shrink-0" size={20} />
                                <span className="text-gray-400">info@evsenso.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-8 uppercase tracking-wider relative inline-block">
                            Newsletter
                            <span className="absolute -bottom-2 left-0 w-8 h-1 bg-secondary"></span>
                        </h4>
                        <p className="text-gray-400 mb-6">Subscribe for the latest industrial insights and product updates.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white rounded focus:outline-none focus:border-secondary transition-colors"
                            />
                            <button className="absolute right-1 top-1 bottom-1 bg-secondary px-4 rounded font-bold hover:bg-orange-600 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>© 2026 Evsenso Engineering Pvt Ltd. All Rights Reserved.</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
