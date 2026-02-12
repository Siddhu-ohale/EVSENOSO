"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { ArrowLeft, CheckCircle2, Download, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const ProductDetailPage = () => {
    const { slug } = useParams();
    const router = useRouter();
    const product = products.find((p) => p.slug === slug);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center p-4">
                <div>
                    <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
                    <button onClick={() => router.push("/products")} className="text-secondary font-bold hover:underline">
                        Return to Catalog
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <PageHeader
                title={product.name}
                subtitle={product.category}
            />

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <Link
                        href="/products"
                        className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors mb-12"
                    >
                        <ArrowLeft size={16} className="mr-2" />
                        Back to Catalog
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        {/* Image Gallery Mockup */}
                        <div className="space-y-6">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-bg-light p-8 rounded-sm overflow-hidden border border-gray-100 relative h-[500px]"
                            >
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-12"
                                />
                            </motion.div>
                            <div className="grid grid-cols-4 gap-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="bg-bg-light aspect-square rounded-sm border border-gray-100 hover:border-secondary transition-colors cursor-pointer opacity-50 hover:opacity-100"></div>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div>
                            <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">{product.category}</span>
                            <h1 className="text-3xl md:text-5xl font-bold text-primary mb-6 leading-tight uppercase">{product.name}</h1>
                            <p className="text-gray-500 text-lg leading-relaxed mb-8">
                                {product.description}
                            </p>

                            <div className="space-y-4 mb-10">
                                <div className="flex items-center text-primary font-bold">
                                    <CheckCircle2 className="text-secondary mr-3" size={20} />
                                    Industrial Grade Reliability
                                </div>
                                <div className="flex items-center text-primary font-bold">
                                    <CheckCircle2 className="text-secondary mr-3" size={20} />
                                    ISO 9001 Certified Manufacturing
                                </div>
                                <div className="flex items-center text-primary font-bold">
                                    <CheckCircle2 className="text-secondary mr-3" size={20} />
                                    Custom Calibration Included
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 mb-12">
                                <button className="bg-secondary text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-orange-600 transition-all flex items-center shadow-xl shadow-orange-500/20">
                                    <MessageSquare className="mr-3" size={18} />
                                    Request Quote
                                </button>
                                <button className="bg-primary text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all flex items-center">
                                    <Download className="mr-3" size={18} />
                                    Datasheet (PDF)
                                </button>
                            </div>

                            {/* Specs Table */}
                            <div className="border border-gray-100 rounded-sm">
                                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                                    <h3 className="text-primary font-bold uppercase tracking-tight">Technical Specifications</h3>
                                </div>
                                <div className="divide-y divide-gray-100">
                                    {Object.entries(product.specs).map(([key, value]) => (
                                        <div key={key} className="grid grid-cols-2 px-6 py-4">
                                            <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{key}</span>
                                            <span className="text-primary font-bold text-sm tracking-tight">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection />
        </>
    );
};

export default ProductDetailPage;
