"use client";

import React from "react";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { blogs } from "@/data/blogs";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

const BlogPage = () => {
    return (
        <>
            <PageHeader
                title="Industrial Insights"
                subtitle="Latest news, technical guides, and trends from the world of engineering."
            />

            <section className="py-24 bg-bg-light">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {blogs.map((blog) => (
                            <div key={blog.id} className="bg-white border border-gray-100 shadow-sm group">
                                <div className="relative h-60 overflow-hidden">
                                    <div className="absolute top-4 left-4 z-10 bg-secondary text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">
                                        {blog.category}
                                    </div>
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-8">
                                    <div className="flex gap-4 text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                                        <span className="flex items-center"><Calendar size={12} className="mr-2 text-secondary" /> {blog.date}</span>
                                        <span className="flex items-center"><User size={12} className="mr-2 text-secondary" /> By {blog.author}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-tight leading-tight group-hover:text-secondary transition-colors">
                                        <Link href={`/blog/${blog.slug}`}>
                                            {blog.title}
                                        </Link>
                                    </h3>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                                        {blog.excerpt}
                                    </p>
                                    <Link
                                        href={`/blog/${blog.slug}`}
                                        className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] text-primary hover:text-secondary transition-colors"
                                    >
                                        Read Full Story
                                        <ArrowRight size={14} className="ml-2" />
                                    </Link>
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

export default BlogPage;
