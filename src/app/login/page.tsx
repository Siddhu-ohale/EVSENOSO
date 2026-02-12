"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, ArrowLeft, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/utils";

const LoginPage = () => {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        // Simulate a small delay for "cool factor"
        setTimeout(() => {
            if (email === "admin@gmail.com" && password === "admin123") {
                router.push("/admin/dashboard");
            } else {
                setError("Invalid credentials. Access denied.");
                setIsLoading(false);
            }
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-[#1A1A2E] flex items-center justify-center p-0 md:p-6 font-inter overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-6xl h-full md:h-[min(800px,90vh)] bg-[#121221] shadow-2xl flex flex-col md:flex-row overflow-hidden md:rounded-2xl border border-white/5"
            >
                {/* Left Side: Decorative Industrial Section */}
                <div className="w-full md:w-1/2 relative bg-primary overflow-hidden hidden md:block">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
                            alt="Industrial Engineering"
                            fill
                            className="object-cover opacity-40 mix-blend-luminosity scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10 h-full p-12 flex flex-col justify-between">
                        <div>
                            <Link href="/" className="inline-flex items-center space-x-3 group">
                                <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center font-bold text-white text-lg shadow-lg">E</div>
                                <span className="text-xl font-bold tracking-tighter text-white">EVSENSO</span>
                            </Link>
                        </div>

                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                                    Precision Engineering, <br />
                                    <span className="text-secondary">Reliable Solutions.</span>
                                </h2>
                                <p className="text-gray-400 mt-6 max-w-md leading-relaxed">
                                    Access the core instrumentation and sensor management portal. Authorized engineering personnel only.
                                </p>
                            </motion.div>

                            <div className="flex items-center space-x-2 pt-8">
                                <div className="w-12 h-1 bg-secondary rounded-full"></div>
                                <div className="w-2 h-1 bg-gray-700 rounded-full"></div>
                                <div className="w-2 h-1 bg-gray-700 rounded-full"></div>
                            </div>
                        </div>

                        <Link href="/" className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-white transition-colors group">
                            <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to Website
                        </Link>
                    </div>

                    {/* Industrial Texture Overlay */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>

                {/* Right Side: Login Form */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-[#16162a]">
                    <div className="max-w-md mx-auto w-full">
                        {/* Mobile Logo */}
                        <div className="md:hidden flex justify-center mb-8">
                            <div className="w-12 h-12 bg-secondary rounded flex items-center justify-center font-bold text-white text-xl">E</div>
                        </div>

                        <div className="mb-10">
                            <h1 className="text-3xl font-bold text-white tracking-tight">Sign In</h1>
                            <div className="flex items-center space-x-2 mt-2">
                                <p className="text-gray-400 text-sm italic">Authorized personnel access portal</p>
                            </div>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            {/* Error Message */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg flex items-center space-x-3"
                                    >
                                        <AlertCircle className="text-red-500 shrink-0" size={18} />
                                        <p className="text-red-500 text-sm font-semibold">{error}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Work Email</label>
                                    <div className="relative group">
                                        <input
                                            required
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="admin@gmail.com"
                                            className="w-full bg-white/5 border border-white/10 px-12 py-3.5 text-white text-sm focus:outline-none focus:border-secondary/50 focus:bg-white/[0.07] transition-all rounded-xl placeholder:text-gray-600"
                                        />
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-secondary transition-colors" size={18} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Access PIN</label>
                                    <div className="relative group">
                                        <input
                                            required
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full bg-white/5 border border-white/10 px-12 py-3.5 text-white text-sm focus:outline-none focus:border-secondary/50 focus:bg-white/[0.07] transition-all rounded-xl placeholder:text-gray-600"
                                        />
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 group-focus-within:text-secondary transition-colors" size={18} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-xs">
                                <label className="flex items-center text-gray-500 font-medium cursor-pointer hover:text-gray-300 transition-colors group">
                                    <div className="w-4 h-4 rounded border border-white/10 bg-white/5 mr-2 flex items-center justify-center group-hover:border-secondary transition-colors">
                                        <div className="w-2 h-2 bg-secondary rounded-sm opacity-0 checked-checkbox"></div>
                                    </div>
                                    <input type="checkbox" className="hidden" />
                                    Remember terminal
                                </label>
                                <a href="#" className="text-secondary font-bold hover:text-orange-400 transition-colors">Forgot Access?</a>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={cn(
                                    "w-full bg-secondary text-white py-4 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all flex items-center justify-center shadow-xl shadow-secondary/10 relative overflow-hidden group",
                                    isLoading && "opacity-80 cursor-not-allowed"
                                )}
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Authorizing...</span>
                                    </div>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>

                            {/* Divider */}
                            <div className="relative py-4 flex items-center">
                                <div className="flex-grow border-t border-white/5"></div>
                                <span className="flex-shrink mx-4 text-[10px] font-bold text-gray-600 uppercase tracking-widest">Or continue with</span>
                                <div className="flex-grow border-t border-white/5"></div>
                            </div>

                            {/* Social Login Buttons (UI Only) */}
                            <div className="grid grid-cols-2 gap-4">
                                <button type="button" className="flex items-center justify-center space-x-2 bg-white/5 border border-white/10 py-3 rounded-xl hover:bg-white/10 transition-colors">
                                    <Globe size={18} className="text-gray-400" />
                                    <span className="text-xs font-bold text-white">Google</span>
                                </button>
                                <button type="button" className="flex items-center justify-center space-x-2 bg-white/5 border border-white/10 py-3 rounded-xl hover:bg-white/10 transition-colors">
                                    <ShieldCheck size={18} className="text-gray-400" />
                                    <span className="text-xs font-bold text-white">SSO</span>
                                </button>
                            </div>
                        </form>

                        <div className="mt-12 text-center">
                            <p className="text-xs text-gray-500">
                                Need an admin account? <a href="#" className="text-secondary font-bold hover:underline">Contact Support</a>
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Background Grain/Noise */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </div>
    );
};

export default LoginPage;
