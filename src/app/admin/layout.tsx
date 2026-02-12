"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/admin/Sidebar";
import AdminHeader from "@/components/admin/Header";
import { motion } from "framer-motion";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 flex overflow-x-hidden">
            <AdminSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

            <motion.div
                animate={{ marginLeft: isCollapsed ? 80 : 256 }}
                className="flex-grow flex flex-col w-full"
            >
                <AdminHeader />
                <main className="p-10 flex-grow">
                    {children}
                </main>
            </motion.div>
        </div>
    );
}
