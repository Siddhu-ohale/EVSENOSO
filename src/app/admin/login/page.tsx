"use client";

import React from "react";
import Link from "next/link";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const AdminLoginPage = () => {
    return (
        <div className="min-h-screen bg-bg-light flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-white p-10 md:p-12 border border-gray-100 shadow-2xl rounded-sm">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-6 shadow-xl">
                            <Lock className="text-secondary" size={28} />
                        </div>
                        <h2 className="text-2xl font-bold text-primary uppercase tracking-tight">Admin <span className="text-secondary">Portal</span></h2>
                        <p className="text-gray-400 text-sm mt-2">Authorized Engineering Personnel Only</p>
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Work Email</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="admin@evsenso.com"
                                    className="w-full bg-bg-light border border-gray-100 px-12 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm"
                                />
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Access Pin</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-bg-light border border-gray-100 px-12 py-4 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm"
                                />
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center text-gray-500 font-medium cursor-pointer">
                                <input type="checkbox" className="mr-2 accent-secondary" />
                                Remember this terminal
                            </label>
                            <a href="#" className="text-secondary font-bold hover:underline">Reset Access</a>
                        </div>

                        <Link
                            href="/admin/dashboard"
                            className="w-full bg-primary text-white py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-sm hover:bg-secondary transition-all flex items-center justify-center shadow-xl shadow-gray-200"
                        >
                            Sign In
                            <ArrowRight size={18} className="ml-3" />
                        </Link>
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-50 text-center">
                        <Link href="/" className="text-gray-400 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                            Back to Home Page
                        </Link>
                    </div>
                </div>

                <p className="text-center text-gray-400 text-[10px] font-medium uppercase tracking-[0.2em] mt-8">
                    Secure System • Encryption Active • IP Logged
                </p>
            </motion.div>
        </div>
    );
};

export default AdminLoginPage;
