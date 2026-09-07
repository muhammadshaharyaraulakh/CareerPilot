import React from "react";
import {
    BuildingOfficeIcon,
    BriefcaseIcon,
    DocumentTextIcon,
    BanknotesIcon,
    UsersIcon,
    CheckCircleIcon,
    ClockIcon,
    ArrowTrendingUpIcon,
    ChevronRightIcon,
    ShieldCheckIcon,
} from "@heroicons/react/24/outline";

export default function AdminOverviewCards({ onNavigateTab }) {
    const stats = [
        {
            title: "Total Companies",
            value: "1,420",
            badge: "12 pending",
            badgeColor: "bg-[#FFF6E6] text-[#F7A531] border-[#FFE3B3]",
            growth: "+8.4% this month",
            icon: BuildingOfficeIcon,
            iconBg: "bg-[#E8F1FF] text-[#0A65CC] border-[#CEE0F5]",
            tab: "Companies & Plans",
        },
        {
            title: "Active Job Posts",
            value: "8,650",
            badge: "24 to review",
            badgeColor: "bg-[#E8F1FF] text-[#0A65CC] border-[#CEE0F5]",
            growth: "+12.1% this week",
            icon: BriefcaseIcon,
            iconBg: "bg-[#E7F6EA] text-[#0BA02C] border-[#B5E8C0]",
            tab: "Jobs Moderation",
        },
        {
            title: "Total Candidates",
            value: "45,800",
            badge: "94% verified",
            badgeColor: "bg-[#E7F6EA] text-[#0BA02C] border-[#B5E8C0]",
            growth: "+1,240 new signups",
            icon: UsersIcon,
            iconBg: "bg-[#FFF6E6] text-[#F7A531] border-[#FFE3B3]",
            tab: "Candidates & Users",
        },
        {
            title: "Monthly Revenue",
            value: "$48,250",
            badge: "+14.2% MRR",
            badgeColor: "bg-[#E7F6EA] text-[#0BA02C] border-[#B5E8C0]",
            growth: "99.2% charge success",
            icon: BanknotesIcon,
            iconBg: "bg-[#E8F1FF] text-[#0A65CC] border-[#CEE0F5]",
            tab: "Subscriptions & Revenue",
        },
    ];

    const moderationQueue = [
        {
            id: 1,
            type: "Company",
            title: "TechCorp Global Solutions",
            subtitle: "Requested Enterprise Subscription Plan ($599/mo)",
            time: "15 min ago",
            icon: BuildingOfficeIcon,
            iconColor: "bg-[#E8F1FF] text-[#0A65CC]",
            tab: "Companies & Plans",
        },
        {
            id: 2,
            type: "Blog",
            title: "20 Cool Modern Fonts for Web Application Design",
            subtitle: "Submitted by Kevin Gilbert (Pending Editorial Review)",
            time: "45 min ago",
            icon: DocumentTextIcon,
            iconColor: "bg-[#FFF0F0] text-[#E05151]",
            tab: "Blogs & Content",
        },
        {
            id: 3,
            type: "Job",
            title: "Senior UI/UX Lead Designer & Developer",
            subtitle: "Posted by Figma Design Studio (Flagged for Salary Verification)",
            time: "2 hours ago",
            icon: BriefcaseIcon,
            iconColor: "bg-[#E7F6EA] text-[#0BA02C]",
            tab: "Jobs Moderation",
        },
    ];

    return (
        <div className="flex flex-col gap-6 mb-8">
            
            {/* Top 4 KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={idx}
                            onClick={() => onNavigateTab && onNavigateTab(stat.tab)}
                            className="group bg-white border border-[#E4E5E8] rounded-xl p-5 shadow-2xs hover:shadow-md hover:border-[#0A65CC]/50 transition-all cursor-pointer flex flex-col justify-between"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-semibold text-[#767E94] group-hover:text-[#0A65CC] transition-colors">
                                    {stat.title}
                                </span>
                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center border shadow-2xs ${stat.iconBg}`}
                                >
                                    <Icon className="w-5 h-5" />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <h3 className="text-2xl sm:text-3xl font-bold text-[#18191C] tracking-tight">
                                        {stat.value}
                                    </h3>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stat.badgeColor}`}>
                                        {stat.badge}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px] text-[#0BA02C] font-semibold mt-1">
                                    <ArrowTrendingUpIcon className="w-3.5 h-3.5" />
                                    <span>{stat.growth}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Moderation Queue & System Health Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                
                {/* Immediate Moderation Queue */}
                <div className="lg:col-span-7 bg-white border border-[#E4E5E8] rounded-xl p-5 sm:p-6 shadow-2xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-gray-100 gap-2">
                        <div>
                            <h3 className="text-base font-bold text-[#18191C] flex items-center gap-2">
                                <span>Immediate Moderation Queue</span>
                            </h3>
                            <p className="text-xs text-[#767E94] mt-0.5">
                                Pending employer registrations, jobs, and editorial articles
                            </p>
                        </div>
                        <span className="self-start sm:self-auto text-xs font-bold px-2.5 py-1 bg-[#FFF6E6] text-[#F7A531] rounded-md border border-[#FFE3B3]">
                            44 Items Pending
                        </span>
                    </div>

                    <div className="flex flex-col gap-3">
                        {moderationQueue.map((item) => {
                            const ItemIcon = item.icon;
                            return (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-[#F8F9FA] hover:bg-[#F1F2F4] border border-[#E4E5E8]/60 rounded-xl transition-all gap-3"
                                >
                                    <div className="flex items-start sm:items-center gap-3">
                                        <div
                                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.iconColor}`}
                                        >
                                            <ItemIcon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="text-xs sm:text-sm font-bold text-[#18191C]">
                                                    {item.title}
                                                </h4>
                                                <span className="text-[10px] text-[#767E94] font-medium hidden sm:inline">
                                                    • {item.time}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-[#5E6670] mt-0.5 line-clamp-1">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => onNavigateTab && onNavigateTab(item.tab)}
                                        className="self-end sm:self-auto px-3.5 py-1.5 bg-[#0A65CC] hover:bg-[#0852A8] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer shadow-2xs shrink-0"
                                    >
                                        Review
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Platform Infrastructure & Gateways */}
                <div className="lg:col-span-5 bg-white border border-[#E4E5E8] rounded-xl p-5 sm:p-6 shadow-2xs flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="text-base font-bold text-[#18191C]">
                                Platform Gateways & Engine
                            </h3>
                            <span className="w-2.5 h-2.5 rounded-full bg-[#0BA02C] ring-4 ring-[#0BA02C]/20" />
                        </div>
                        <p className="text-xs text-[#767E94] mb-4">
                            Real-time platform services and webhook health
                        </p>

                        <div className="flex flex-col gap-2.5 text-xs">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F8F9FA] border border-gray-100">
                                <div>
                                    <p className="font-semibold text-[#18191C]">Email Broadcaster Engine</p>
                                    <p className="text-[10px] text-[#767E94]">Amazon SES / Mailgun Active</p>
                                </div>
                                <span className="inline-flex items-center gap-1 text-[11px] text-[#0BA02C] font-bold bg-[#E7F6EA] px-2 py-0.5 rounded border border-[#B5E8C0]">
                                    <CheckCircleIcon className="w-3.5 h-3.5" /> 99.98%
                                </span>
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F8F9FA] border border-gray-100">
                                <div>
                                    <p className="font-semibold text-[#18191C]">Payment Gateways</p>
                                    <p className="text-[10px] text-[#767E94]">Stripe Webhooks & PayPal v2</p>
                                </div>
                                <span className="inline-flex items-center gap-1 text-[11px] text-[#0BA02C] font-bold bg-[#E7F6EA] px-2 py-0.5 rounded border border-[#B5E8C0]">
                                    <CheckCircleIcon className="w-3.5 h-3.5" /> Live
                                </span>
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F8F9FA] border border-gray-100">
                                <div>
                                    <p className="font-semibold text-[#18191C]">Database & Asset CDN</p>
                                    <p className="text-[10px] text-[#767E94]">PostgreSQL + Cloudflare CDN</p>
                                </div>
                                <span className="inline-flex items-center gap-1 text-[11px] text-[#0BA02C] font-bold bg-[#E7F6EA] px-2 py-0.5 rounded border border-[#B5E8C0]">
                                    <CheckCircleIcon className="w-3.5 h-3.5" /> 38ms
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#767E94]">
                            Audit timestamp: Today 12:45 PM
                        </span>
                        <button
                            type="button"
                            onClick={() => onNavigateTab && onNavigateTab("Settings")}
                            className="text-xs font-bold text-[#0A65CC] hover:underline flex items-center gap-1"
                        >
                            <span>Configure</span>
                            <ChevronRightIcon className="w-3 h-3" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
