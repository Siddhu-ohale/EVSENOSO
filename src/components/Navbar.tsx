"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { cn } from "@/utils/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Hide Navbar on Login and Admin pages - MUST BE AFTER HOOKS
    if (pathname === "/login" || pathname.startsWith("/admin")) {
        return null;
    }

    return (
        <nav
            className={cn(
                "fixed w-full z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-white/95 backdrop-blur-md py-3 border-gray-100 shadow-sm"
                    : "bg-transparent py-5 border-transparent"
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">E</span>
                        </div>
                        <span
                            className={cn(
                                "text-2xl font-bold tracking-tighter",
                                scrolled ? "text-primary" : "text-white"
                            )}
                        >
                            EVSENSO
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-semibold uppercase tracking-wider transition-colors hover:text-secondary",
                                    pathname === link.href
                                        ? "text-secondary"
                                        : scrolled
                                            ? "text-primary"
                                            : "text-white/90"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            className={cn(
                                "p-2 rounded-full transition-colors",
                                scrolled ? "text-primary" : "text-white"
                            )}
                        >
                            <Search size={20} />
                        </button>
                        <Link
                            href="/login"
                            className="bg-secondary text-white px-6 py-2.5 rounded-sm font-bold text-sm uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-500/20"
                        >
                            Login
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden flex items-center space-x-4">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={cn(
                                "p-2",
                                scrolled ? "text-primary" : "text-white"
                            )}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "text-lg font-bold uppercase py-2 border-b border-gray-50",
                                        pathname === link.href ? "text-secondary" : "text-primary"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className="bg-secondary text-white text-center py-4 rounded-sm font-bold uppercase mt-4"
                            >
                                Login
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
