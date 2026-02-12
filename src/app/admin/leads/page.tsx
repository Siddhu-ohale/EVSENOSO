"use client";

import React from "react";
import { Mail, Phone, Calendar, MoreVertical, CheckCircle, Clock } from "lucide-react";

const AdminLeads = () => {
    const leads = [
        { id: "1", client: "TATA Motors", email: "procurement@tata.com", phone: "+91 22 6665 8282", interest: "Pressure Sensor P100", date: "2 mins ago", status: "New" },
        { id: "2", client: "SolarWorks", email: "h.chen@solarworks.tech", phone: "+1 415 555 0123", interest: "Power Supply 24V", date: "1 hour ago", status: "Contacted" },
        { id: "3", client: "BioLab Pro", email: "admin@biolab.co.in", phone: "+91 80 2345 6789", interest: "Data Logger DL-X1", date: "5 hours ago", status: "Pending" },
        { id: "4", client: "AeroDynamics", email: "j.doe@aerodynamics.com", phone: "+44 20 7946 0001", interest: "Embedded Controller", date: "Yesterday", status: "Closed" },
        { id: "5", client: "GreenEnergy Solutions", email: "info@greenenergy.de", phone: "+49 30 123456", interest: "Solar Monitoring System", date: "2 days ago", status: "New" },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary uppercase tracking-tight">Sales <span className="text-secondary">Leads</span></h1>
                    <p className="text-gray-400 text-sm mt-1">Track and manage incoming project inquiries.</p>
                </div>
                <div className="flex space-x-3">
                    <div className="px-4 py-2 bg-blue-50 border border-blue-100 rounded-sm flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">2 New Today</span>
                    </div>
                </div>
            </div>

            {/* Leads Table */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                            <th className="px-6 py-4 border-b border-gray-100">Client / Contact</th>
                            <th className="px-6 py-4 border-b border-gray-100">Interested In</th>
                            <th className="px-6 py-4 border-b border-gray-100">Received</th>
                            <th className="px-6 py-4 border-b border-gray-100">Status</th>
                            <th className="px-6 py-4 border-b border-gray-100 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {leads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-gray-50 transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="text-sm font-bold text-primary">{lead.client}</div>
                                    <div className="flex items-center space-x-3 mt-1 text-[10px] text-gray-400">
                                        <span className="flex items-center italic break-all"><Mail size={12} className="mr-1 text-gray-300" /> {lead.email}</span>
                                        <span className="flex items-center"><Phone size={12} className="mr-1 text-gray-300" /> {lead.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="text-[11px] font-bold text-gray-700 uppercase tracking-tight">{lead.interest}</div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center text-gray-400 text-[11px] font-medium">
                                        <Clock size={12} className="mr-1.5" />
                                        {lead.date}
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${lead.status === 'New' ? 'bg-blue-100 text-blue-600' :
                                        lead.status === 'Contacted' ? 'bg-green-100 text-green-600' :
                                            lead.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                                'bg-gray-100 text-gray-400'
                                        }`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <button className="p-2 text-gray-300 hover:text-primary hover:bg-gray-100 rounded-sm transition-colors">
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

export default AdminLeads;
