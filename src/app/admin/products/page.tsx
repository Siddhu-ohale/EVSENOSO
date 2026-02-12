"use client";

import React from "react";
import { products } from "@/data/products";
import { Plus, MoreVertical, Search, Filter } from "lucide-react";
import Image from "next/image";

const AdminProducts = () => {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary uppercase tracking-tight">Products <span className="text-secondary">Catalog</span></h1>
                    <p className="text-gray-400 text-sm mt-1">Manage and update your industrial products.</p>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-xs flex items-center hover:bg-secondary transition-all shadow-xl shadow-gray-200 group">
                    <Plus size={16} className="mr-2 group-hover:rotate-90 transition-transform" />
                    New Product
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex items-center space-x-4">
                <div className="relative flex-grow max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search products by name or SKU..."
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-sm focus:outline-none focus:border-secondary transition-colors text-sm"
                    />
                </div>
                <button className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-gray-100 rounded-sm text-sm font-bold text-gray-400 hover:text-primary transition-colors">
                    <Filter size={16} />
                    <span>Filter</span>
                </button>
            </div>

            {/* Products Table */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                            <th className="px-6 py-4">Product Info</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Specifications</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-gray-100 rounded-sm relative overflow-hidden flex-shrink-0">
                                            {/* In a real app, use next/image here */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-primary">{product.name}</div>
                                            <div className="text-[10px] text-gray-400 font-mono mt-0.5">ID: {product.slug.toUpperCase()}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-[10px] font-black uppercase tracking-widest bg-gray-100 text-gray-500 px-2 py-1 rounded">
                                        {product.category}
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-[11px] text-gray-400 font-medium">
                                    {Object.entries(product.specs).slice(0, 2).map(([key, val]) => `${key}: ${val}`).join(" | ")}...
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <button className="text-gray-300 hover:text-primary transition-colors">
                                        <MoreVertical size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProducts;
