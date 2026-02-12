"use client";

import React from "react";
import { blogs } from "@/data/blogs";
import { Plus, MoreVertical, Edit, Trash2 } from "lucide-react";

const AdminBlogs = () => {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary uppercase tracking-tight">Engineering <span className="text-secondary">Insights</span></h1>
                    <p className="text-gray-400 text-sm mt-1">Review and publish technical articles and news.</p>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-xs flex items-center hover:bg-secondary transition-all shadow-xl shadow-gray-200 group">
                    <Plus size={16} className="mr-2 group-hover:rotate-90 transition-transform" />
                    New Post
                </button>
            </div>

            {/* Blogs List */}
            <div className="grid grid-cols-1 gap-4">
                {blogs.map((post) => (
                    <div key={post.id} className="bg-white border border-gray-100 p-6 rounded-sm shadow-sm flex items-center justify-between hover:border-secondary/20 transition-all">
                        <div className="flex items-center space-x-6">
                            <div className="w-24 h-16 bg-gray-100 rounded-sm relative overflow-hidden flex-shrink-0">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                            </div>
                            <div>
                                <div className="flex items-center space-x-3 mb-1">
                                    <span className="text-[9px] font-black uppercase tracking-widest bg-orange-50 text-secondary px-2 py-0.5 rounded">
                                        {post.category}
                                    </span>
                                    <span className="text-[9px] font-bold text-gray-400 uppercase">{post.date}</span>
                                </div>
                                <h3 className="text-lg font-bold text-primary leading-snug">{post.title}</h3>
                                <p className="text-xs text-gray-500 mt-1">By <span className="font-bold">{post.author}</span></p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-secondary hover:bg-orange-50 rounded transition-all">
                                <Edit size={18} />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-all">
                                <Trash2 size={18} />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-primary rounded transition-all">
                                <MoreVertical size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminBlogs;
