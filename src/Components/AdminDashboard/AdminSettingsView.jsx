import React, { useState } from "react";
import {
    Cog6ToothIcon,
    ShieldCheckIcon,
    EnvelopeIcon,
    KeyIcon,
    CheckCircleIcon,
    GlobeAltIcon,
} from "@heroicons/react/24/outline";

export default function AdminSettingsView() {
    const [siteTitle, setSiteTitle] = useState("JobPilot Job Portal");
    const [supportEmail, setSupportEmail] = useState("support@jobpilot.com");
    const [autoApproveCompanies, setAutoApproveCompanies] = useState(false);
    const [autoApproveJobs, setAutoApproveJobs] = useState(false);
    const [savedNotice, setSavedNotice] = useState(false);

    const handleSaveSettings = (e) => {
        e.preventDefault();
        setSavedNotice(true);
        setTimeout(() => setSavedNotice(false), 4000);
    };

    return (
        <div className="bg-white border border-[#E4E5E8] rounded-xl p-4 sm:p-6 shadow-2xs max-w-3xl">
            
            {/* View Header */}
            <div className="pb-5 mb-5 border-b border-[#E4E5E8]">
                <h2 className="text-base sm:text-lg font-bold text-[#18191C] flex items-center gap-2">
                    <Cog6ToothIcon className="w-5 h-5 text-[#0A65CC]" />
                    Platform Admin Configuration
                </h2>
                <p className="text-xs text-[#767E94] mt-0.5">
                    Configure core system behavior, auto-moderation rules, and system identity.
                </p>
            </div>

            {savedNotice && (
                <div className="mb-6 p-4 bg-[#E7F6EA] border border-[#B5E8C0] rounded-xl text-xs font-bold text-[#0BA02C] flex items-center gap-2">
                    <CheckCircleIcon className="w-5 h-5 shrink-0" />
                    <span>Admin Configuration Saved Successfully!</span>
                </div>
            )}

            <form onSubmit={handleSaveSettings} className="flex flex-col gap-6">
                
                {/* General Settings */}
                <div>
                    <h3 className="text-xs font-bold text-[#18191C] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <GlobeAltIcon className="w-4 h-4 text-[#0A65CC]" />
                        General System Identity
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-[#18191C] mb-1.5">
                                Platform Name
                            </label>
                            <input
                                type="text"
                                value={siteTitle}
                                onChange={(e) => setSiteTitle(e.target.value)}
                                className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 focus:outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-[#18191C] mb-1.5">
                                Official Support Email
                            </label>
                            <input
                                type="email"
                                value={supportEmail}
                                onChange={(e) => setSupportEmail(e.target.value)}
                                className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 focus:outline-none transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Auto Moderation Toggles */}
                <div className="pt-5 border-t border-[#E4E5E8]">
                    <h3 className="text-xs font-bold text-[#18191C] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <ShieldCheckIcon className="w-4 h-4 text-[#0A65CC]" />
                        Auto Moderation Rules
                    </h3>
                    <div className="flex flex-col gap-3">
                        <label className="flex items-center justify-between p-4 bg-[#F8F9FA] hover:bg-gray-100/80 border border-[#E4E5E8] rounded-xl cursor-pointer transition-colors">
                            <div>
                                <span className="text-xs font-bold text-[#18191C] block">
                                    Auto Approve Registered Companies
                                </span>
                                <span className="text-[11px] text-[#767E94] mt-0.5 block">
                                    If enabled, newly registered companies bypass admin approval queue
                                </span>
                            </div>
                            <input
                                type="checkbox"
                                checked={autoApproveCompanies}
                                onChange={(e) => setAutoApproveCompanies(e.target.checked)}
                                className="w-4 h-4 text-[#0A65CC] rounded border-[#E4E5E8] focus:ring-[#0A65CC] cursor-pointer"
                            />
                        </label>

                        <label className="flex items-center justify-between p-4 bg-[#F8F9FA] hover:bg-gray-100/80 border border-[#E4E5E8] rounded-xl cursor-pointer transition-colors">
                            <div>
                                <span className="text-xs font-bold text-[#18191C] block">
                                    Auto Approve Employer Job Posts
                                </span>
                                <span className="text-[11px] text-[#767E94] mt-0.5 block">
                                    If enabled, submitted job listings go live immediately without moderation
                                </span>
                            </div>
                            <input
                                type="checkbox"
                                checked={autoApproveJobs}
                                onChange={(e) => setAutoApproveJobs(e.target.checked)}
                                className="w-4 h-4 text-[#0A65CC] rounded border-[#E4E5E8] focus:ring-[#0A65CC] cursor-pointer"
                            />
                        </label>
                    </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-[#E4E5E8] flex justify-end">
                    <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#0A65CC] hover:bg-[#0852A8] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors cursor-pointer"
                    >
                        Save Configuration Changes
                    </button>
                </div>
            </form>
        </div>
    );
}
