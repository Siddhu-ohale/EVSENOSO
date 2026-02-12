"use client";

import React from "react";
import {
    Plus,
    ArrowUpRight,
    MoreVertical
} from "lucide-react";

const AdminDashboard = () => {
    const stats = [
        { label: "Total Products", value: "128", trend: "+12%", color: "text-blue-600" },
        { label: "Active Blogs", value: "24", trend: "+4%", color: "text-orange-600" },
        { label: "New Leads", value: "18", trend: "+25%", color: "text-green-600" },
        { label: "System Uptime", value: "99.9%", trend: "Stable", color: "text-purple-600" },
    ];

    return (
        <div className="space-y-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary uppercase tracking-tight">Overview</h1>
                    <p className="text-gray-400 text-sm mt-1">System status and operational summary.</p>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-sm font-bold uppercase tracking-widest text-xs flex items-center hover:bg-secondary transition-all shadow-xl shadow-gray-200 group">
                    <Plus size={16} className="mr-2 group-hover:rotate-90 transition-transform" />
                    Add New Product
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-8 border border-gray-100 shadow-sm rounded-sm hover:shadow-md transition-shadow">
                        <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-2">{stat.label}</div>
                        <div className="flex items-end justify-between">
                            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                            <div className="text-[10px] font-bold text-green-500 flex items-center bg-green-50 px-2 py-1 rounded">
                                <ArrowUpRight size={10} className="mr-1" />
                                {stat.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Table Area */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                    <h3 className="font-bold text-primary uppercase tracking-tight">Recent Product Inquiries</h3>
                    <button className="text-xs font-bold text-secondary uppercase tracking-widest hover:underline">View All Leads</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                                <th className="px-6 py-4">Client</th>
                                <th className="px-6 py-4">Interest</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {[
                                { client: "TATA Motors", product: "Pressure Sensor P100", date: "2 mins ago", status: "New" },
                                { client: "SolarWorks", product: "Power Supply 24V", date: "1 hour ago", status: "Contacted" },
                                { client: "BioLab Pro", product: "Data Logger DL-X1", date: "5 hours ago", status: "Pending" },
                                { client: "AeroDynamics", product: "Embedded Controller", date: "Yesterday", status: "Closed" },
                            ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-5">
                                        <div className="text-sm font-bold text-primary">{row.client}</div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-tight">{row.product}</div>
                                    </td>
                                    <td className="px-6 py-5 text-gray-400 text-[11px] font-bold uppercase">
                                        {row.date}
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded ${row.status === 'New' ? 'bg-blue-100 text-blue-600' :
                                            row.status === 'Contacted' ? 'bg-green-100 text-green-600' :
                                                row.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                                    'bg-gray-100 text-gray-400'
                                            }`}>
                                            {row.status}
                                        </span>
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
        </div>
    );
};

export default AdminDashboard;
