import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import { Menu, Calendar, ShieldCheck, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import AdminNavbar from "@/Components/AdminDashboard/AdminNavbar";
import AdminSidebar from "@/Components/AdminDashboard/AdminSidebar";
import AdminOverviewCards from "@/Components/AdminDashboard/AdminOverviewCards";
import CompaniesApprovalView from "@/Components/AdminDashboard/CompaniesApprovalView";
import JobsModerationView from "@/Components/AdminDashboard/JobsModerationView";
import BlogModerationView from "@/Components/AdminDashboard/BlogModerationView";
import PromotionalEmailBroadcaster from "@/Components/AdminDashboard/PromotionalEmailBroadcaster";
import CandidatesManagementView from "@/Components/AdminDashboard/CandidatesManagementView";
import SubscriptionsRevenueView from "@/Components/AdminDashboard/SubscriptionsRevenueView";
import AdminSettingsView from "@/Components/AdminDashboard/AdminSettingsView";

export default function AdminDashboard({ auth }) {
    const [activeTab, setActiveTab] = useState("Overview");
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const adminName = auth?.user?.name || "System Administrator";

    const formattedDate = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date());

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans text-[#18191C] antialiased selection:bg-[#0A65CC] selection:text-white">
            <Head title="Admin Dashboard - JobPilot" />

            {/* Top Admin Sticky Navbar */}
            <AdminNavbar
                adminUser={adminName}
                onMobileSidebarToggle={() => setIsMobileSidebarOpen(true)}
                onNavigateTab={setActiveTab}
            />

            {/* Main Content Area with Sidebar */}
            <div className="flex-1 w-full">
                <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row w-full min-h-[calc(100vh-62px)]">
                    
                    {/* Collapsible/Fixed Sidebar */}
                    <AdminSidebar
                        activeItem={activeTab}
                        setActiveItem={setActiveTab}
                        isMobileOpen={isMobileSidebarOpen}
                        setIsMobileOpen={setIsMobileSidebarOpen}
                        counts={{ companies: 12, jobs: 24, blogs: 8 }}
                    />

                    {/* Main Dynamic Viewport */}
                    <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full overflow-x-hidden">
                        
                        {/* Mobile Navigation Trigger Strip (for tablets / mobile) */}
                        <div className="lg:hidden flex items-center justify-between gap-3 mb-5 p-3 bg-white border border-[#E4E5E8] rounded-xl shadow-2xs">
                            <button
                                type="button"
                                onClick={() => setIsMobileSidebarOpen(true)}
                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E8F1FF] text-[#0A65CC] border border-[#CEE0F5] rounded-lg text-xs font-bold transition-colors cursor-pointer"
                            >
                                <Menu className="w-4 h-4" />
                                <span>Switch Section</span>
                            </button>
                            <span className="text-xs font-bold text-[#18191C]">
                                {activeTab}
                            </span>
                        </div>

                        {/* Page Header with Breadcrumbs and Realtime Date */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-[#E4E5E8]/80">
                            <div>
                                <div className="flex items-center gap-2 text-xs font-semibold text-[#767E94] mb-1">
                                    <span>Admin Portal</span>
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                                    <span className="text-[#0A65CC]">{activeTab}</span>
                                </div>
                                <h1 className="text-xl sm:text-2xl font-bold text-[#18191C] tracking-tight">
                                    {activeTab}
                                </h1>
                                <p className="text-xs sm:text-sm text-[#5E6670] mt-0.5">
                                    Welcome back, {adminName}. Manage platform moderation, companies, and communications.
                                </p>
                            </div>

                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#E4E5E8] rounded-lg text-xs font-semibold text-[#5E6670] shadow-2xs self-start sm:self-auto shrink-0">
                                <Calendar className="w-3.5 h-3.5 text-[#0A65CC]" />
                                <span>{formattedDate}</span>
                            </div>
                        </div>

                        {/* Animated Tab View Content */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.16 }}
                            >
                                {activeTab === "Overview" && (
                                    <AdminOverviewCards onNavigateTab={setActiveTab} />
                                )}

                                {activeTab === "Companies & Plans" && (
                                    <CompaniesApprovalView />
                                )}

                                {activeTab === "Jobs Moderation" && (
                                    <JobsModerationView />
                                )}

                                {activeTab === "Blogs & Content" && (
                                    <BlogModerationView />
                                )}

                                {activeTab === "Email Broadcaster" && (
                                    <PromotionalEmailBroadcaster />
                                )}

                                {activeTab === "Candidates & Users" && (
                                    <CandidatesManagementView />
                                )}

                                {activeTab === "Subscriptions & Revenue" && (
                                    <SubscriptionsRevenueView />
                                )}

                                {activeTab === "Settings" && (
                                    <AdminSettingsView />
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </div>
    );
}
