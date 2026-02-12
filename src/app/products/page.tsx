"use client";

import React, { useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { products } from "@/data/products";
import { Search, Filter, X } from "lucide-react";

const categories = ["All", "Sensors", "Data Loggers", "Embedded Systems", "Power Supply"];

const ProductsPage = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter(p =>
        (activeCategory === "All" || p.category === activeCategory) &&
        (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <>
            <PageHeader
                title="Product Catalog"
                subtitle="Precision instrumentation and embedded controllers for industrial excellence."
            />

            <section className="py-24 bg-bg-light">
                <div className="container mx-auto px-4 md:px-6">
                    {/* Filters and Search */}
                    <div className="bg-white p-6 border border-gray-100 shadow-sm mb-12 flex flex-col lg:flex-row gap-8 items-center justify-between">
                        <div className="flex flex-wrap gap-4 justify-center">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeCategory === cat
                                            ? "bg-secondary text-white shadow-lg shadow-orange-500/20"
                                            : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full lg:w-96 group">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 px-12 py-3 text-sm focus:outline-none focus:border-secondary transition-all rounded-sm"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-secondary transition-colors" size={18} />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-primary transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="mb-8">
                        <span className="text-gray-400 text-sm font-medium">
                            Showing <span className="text-primary font-bold">{filteredProducts.length}</span> Results
                        </span>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center bg-white border border-dashed border-gray-200 rounded-sm">
                            <Search size={48} className="mx-auto text-gray-200 mb-4" />
                            <h3 className="text-xl font-bold text-primary mb-2">No Products Found</h3>
                            <p className="text-gray-500">Try adjusting your search or filters to find what you&apos;re looking for.</p>
                            <button
                                onClick={() => { setActiveCategory("All"); setSearchTerm(""); }}
                                className="mt-6 text-secondary font-bold uppercase text-xs tracking-widest border-b border-secondary"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <CTASection />
        </>
    );
};

export default ProductsPage;
