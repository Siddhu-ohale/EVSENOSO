"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white border border-gray-100 shadow-sm group overflow-hidden flex flex-col h-full"
        >
            <div className="relative h-64 overflow-hidden bg-gray-100">
                {/* Fallback pattern if image is missing */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <Link
                        href={`/products/${product.slug}`}
                        className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors"
                    >
                        <Eye size={20} />
                    </Link>
                </div>
            </div>

            <div className="p-6 flex-grow flex flex-col">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mb-2 block">
                    {product.category}
                </span>
                <h3 className="text-xl font-bold text-primary mb-3 leading-tight group-hover:text-secondary transition-colors">
                    {product.name}
                </h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-grow">
                    {product.shortDescription}
                </p>

                <div className="pt-4 border-t border-gray-50">
                    <Link
                        href={`/products/${product.slug}`}
                        className="text-xs font-bold uppercase tracking-widest text-primary flex items-center hover:text-secondary transition-colors"
                    >
                        View Details
                        <ArrowRight size={14} className="ml-2" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
