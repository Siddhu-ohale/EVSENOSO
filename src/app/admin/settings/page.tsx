"use client";

import React, { useState } from "react";
import { Save, Shield, Bell, Globe, User, Lock, Camera, Key } from "lucide-react";

const AdminSettings = () => {
    const [name, setName] = useState("Admin User");
    const [pin, setPin] = useState("admin123");

    return (
        <div className="space-y-8 pb-10">
            <div>
                <h1 className="text-3xl font-bold text-primary uppercase tracking-tight">System <span className="text-secondary">Settings</span></h1>
                <p className="text-gray-400 text-sm mt-1">Configure your administrative workspace and security.</p>
            </div>

            <div className="space-y-6">
                {/* Profile Management */}
                <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex items-center space-x-3 bg-gray-50/50">
                        <User size={18} className="text-secondary" />
                        <h3 className="font-bold text-primary uppercase tracking-tight text-sm">Profile Management</h3>
                    </div>
                    <div className="p-8">
                        <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-10">
                            <div className="relative group">
                                <div className="w-24 h-24 bg-gray-100 rounded-full border-4 border-gray-50 shadow-md flex items-center justify-center overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                                    <User size={40} className="text-gray-400" />
                                </div>
                                <button className="absolute bottom-0 right-0 p-2 bg-secondary text-white rounded-full shadow-lg hover:bg-orange-600 transition-colors border-2 border-white">
                                    <Camera size={14} />
                                </button>
                            </div>
                            <div className="flex-grow space-y-6 w-full">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Display Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-100 px-4 py-2.5 text-sm rounded-sm focus:outline-none focus:border-secondary transition-colors font-bold text-primary"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Admin Role</label>
                                    <input
                                        type="text"
                                        defaultValue="Super Admin"
                                        disabled
                                        className="w-full bg-gray-100 border border-gray-100 px-4 py-2.5 text-sm rounded-sm text-gray-500 cursor-not-allowed font-medium"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Password Management */}
                <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex items-center space-x-3 bg-gray-50/50">
                        <Key size={18} className="text-secondary" />
                        <h3 className="font-bold text-primary uppercase tracking-tight text-sm">Access & Security</h3>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">New Access PIN</label>
                                <div className="relative">
                                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="password"
                                        value={pin}
                                        onChange={(e) => setPin(e.target.value)}
                                        placeholder="Enter new PIN"
                                        className="w-full bg-gray-50 border border-gray-100 pl-10 pr-4 py-2.5 text-sm rounded-sm focus:outline-none focus:border-secondary transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Confirm Access PIN</label>
                                <div className="relative">
                                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="password"
                                        placeholder="Confirm new PIN"
                                        className="w-full bg-gray-50 border border-gray-100 pl-10 pr-4 py-2.5 text-sm rounded-sm focus:outline-none focus:border-secondary transition-colors"
                                    />
                                </div>
                            </div>
                        </div>
                        <p className="text-[10px] text-gray-400 italic">Changing your access PIN will require you to log in again on all active devices.</p>
                    </div>
                </div>

                {/* General Settings */}
                <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex items-center space-x-3 bg-gray-50/50">
                        <Globe size={18} className="text-secondary" />
                        <h3 className="font-bold text-primary uppercase tracking-tight text-sm">General Configuration</h3>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Company Name</label>
                                <input type="text" defaultValue="Evsenso Engineering Pvt Ltd" className="w-full bg-gray-50 border border-gray-100 px-4 py-2.5 text-sm rounded-sm focus:outline-none focus:border-secondary transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Primary Contact Email</label>
                                <input type="email" defaultValue="admin@evsenso.com" className="w-full bg-gray-50 border border-gray-100 px-4 py-2.5 text-sm rounded-sm focus:outline-none focus:border-secondary transition-colors" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Security Settings Area */}
                <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex items-center space-x-3 bg-gray-50/50">
                        <Shield size={18} className="text-secondary" />
                        <h3 className="font-bold text-primary uppercase tracking-tight text-sm">Advanced Security</h3>
                    </div>
                    <div className="p-8 space-y-6">
                        <div className="flex items-center justify-between py-2">
                            <div>
                                <div className="text-sm font-bold text-primary">Two-Factor Authentication</div>
                                <div className="text-xs text-gray-400">Add an extra layer of security to your account.</div>
                            </div>
                            <div className="w-12 h-6 bg-secondary rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between py-2 border-t border-gray-50">
                            <div>
                                <div className="text-sm font-bold text-primary">IP Whitelisting</div>
                                <div className="text-xs text-gray-400">Restrict access to specific engineering terminals.</div>
                            </div>
                            <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button className="bg-secondary text-white px-8 py-3 rounded-sm font-bold uppercase tracking-widest text-xs flex items-center hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 group">
                    <Save size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                    Save All Changes
                </button>
            </div>
        </div>
    );
};

export default AdminSettings;
