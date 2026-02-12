"use client";

import React from "react";
import { Search, Bell } from "lucide-react";
import Link from "next/link";

const AdminHeader = () => {
    return (
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-30">
            <div className="flex items-center bg-gray-50 border border-gray-100 px-4 py-2 rounded-sm w-96 group focus-within:border-secondary transition-colors">
                <Search size={18} className="text-gray-400 group-focus-within:text-secondary transition-colors" />
                <input
                    type="text"
                    placeholder="Search administration..."
                    className="bg-transparent border-none focus:outline-none px-4 text-sm w-full"
                />
            </div>

            <div className="flex items-center space-x-6">
                <button className="relative text-gray-400 hover:text-primary transition-colors">
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">3</span>
                </button>
                <Link
                    href="/admin/settings"
                    className="flex items-center space-x-4 pl-6 border-l border-gray-100 hover:bg-gray-50 py-2 px-3 rounded-sm transition-all group"
                >
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-bold text-primary leading-none group-hover:text-secondary transition-colors">Admin User</div>
                        <div className="text-[10px] font-bold text-secondary uppercase tracking-widest mt-1">Super Admin</div>
                    </div>
                    <div className="w-10 h-10 bg-gray-100 rounded-full border-2 border-gray-50 shadow-sm relative overflow-hidden group-hover:border-secondary transition-all">
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                    </div>
                </Link>
            </div>
        </header>
    );
};

export default AdminHeader;
