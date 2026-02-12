"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    FileText,
    Users,
    Settings,
    LogOut,
    ChevronRight,
    ChevronLeft
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

interface SidebarProps {
    isCollapsed: boolean;
    setIsCollapsed: (value: boolean) => void;
}

const sidebarItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Blogs", href: "/admin/blogs", icon: FileText },
    { name: "Leads", href: "/admin/leads", icon: Users },
    { name: "Settings", href: "/admin/settings", icon: Settings },
];

const AdminSidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
    const router = useRouter();
    const pathname = usePathname();

    return (
        <motion.div
            animate={{ width: isCollapsed ? 80 : 256 }}
            className="bg-primary text-white flex flex-col fixed left-0 top-0 h-screen z-50 shadow-2xl border-r border-white/5"
        >
            <div className="p-6 border-b border-white/5 flex items-center justify-between relative">
                {!isCollapsed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center space-x-3 overflow-hidden whitespace-nowrap"
                    >
                        <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center font-bold flex-shrink-0">E</div>
                        <span className="text-xl font-bold tracking-tighter">EVSENSO</span>
                    </motion.div>
                )}
                {isCollapsed && (
                    <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center font-bold mx-auto">E</div>
                )}

                {/* Fixed Toggle Button Visibility */}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1.5 rounded-full bg-secondary hover:bg-orange-600 transition-all absolute -right-4 top-1/2 -translate-y-1/2 border-4 border-[#1A1A2E] z-[60] shadow-lg flex items-center justify-center text-white"
                >
                    {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                </button>
            </div>

            <div className="flex-grow p-4 mt-6 overflow-y-auto no-scrollbar">
                <ul className="space-y-2">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`w-full flex items-center rounded transition-all duration-200 ${isActive
                                        ? "bg-secondary text-white shadow-lg shadow-secondary/20"
                                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                                        } ${isCollapsed ? "justify-center px-0 py-3" : "px-4 py-3 space-x-4"}`}
                                >
                                    <item.icon size={20} className="flex-shrink-0" />
                                    {!isCollapsed && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="font-bold text-sm uppercase tracking-widest whitespace-nowrap"
                                        >
                                            {item.name}
                                        </motion.span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="p-4 border-t border-white/5">
                <button
                    onClick={() => router.push("/login")}
                    className={`w-full flex items-center rounded text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-colors ${isCollapsed ? "justify-center px-0 py-3" : "px-4 py-3 space-x-4"}`}
                >
                    <LogOut size={20} className="flex-shrink-0" />
                    {!isCollapsed && (
                        <span className="font-bold text-sm uppercase tracking-widest whitespace-nowrap">Sign Out</span>
                    )}
                </button>
            </div>
        </motion.div>
    );
};

export default AdminSidebar;
