import React from "react";
import {
    ChartBarIcon,
    BuildingOfficeIcon,
    BriefcaseIcon,
    DocumentTextIcon,
    EnvelopeIcon,
    UsersIcon,
    BanknotesIcon,
    Cog6ToothIcon,
    XMarkIcon,
    ShieldCheckIcon,
    ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import { Link } from "@inertiajs/react";

export default function AdminSidebar({
    activeItem,
    setActiveItem,
    isMobileOpen,
    setIsMobileOpen,
    counts = { companies: 12, jobs: 24, blogs: 8 },
}) {
    const navSections = [
        {
            section: "Core",
            items: [
                {
                    name: "Overview",
                    icon: ChartBarIcon,
                },
            ],
        },
        {
            section: "Moderation",
            items: [
                {
                    name: "Companies & Plans",
                    icon: BuildingOfficeIcon,
                    badge: counts.companies,
                },
                {
                    name: "Jobs Moderation",
                    icon: BriefcaseIcon,
                    badge: counts.jobs,
                },
                {
                    name: "Blogs & Content",
                    icon: DocumentTextIcon,
                    badge: counts.blogs,
                },
            ],
        },
        {
            section: "Management",
            items: [
                {
                    name: "Candidates & Users",
                    icon: UsersIcon,
                },
                {
                    name: "Subscriptions & Revenue",
                    icon: BanknotesIcon,
                },
                {
                    name: "Email Broadcaster",
                    icon: EnvelopeIcon,
                },
            ],
        },
        {
            section: "System",
            items: [
                {
                    name: "Settings",
                    icon: Cog6ToothIcon,
                },
            ],
        },
    ];

    const handleSelect = (name) => {
        setActiveItem(name);
        if (setIsMobileOpen) {
            setIsMobileOpen(false);
        }
    };

    const renderNavContent = () => (
        <div className="flex flex-col justify-between h-full">
            <div className="flex flex-col gap-5">
                {navSections.map((sec, sIdx) => (
                    <div key={sIdx}>
                        <div className="text-[10px] font-bold text-[#9199A3] uppercase tracking-wider px-3 mb-2">
                            {sec.section}
                        </div>
                        <nav className="flex flex-col gap-1">
                            {sec.items.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeItem === item.name;
                                return (
                                    <button
                                        key={item.name}
                                        type="button"
                                        onClick={() => handleSelect(item.name)}
                                        className={`relative flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                            isActive
                                                ? "bg-[#E8F1FF] text-[#0A65CC] shadow-2xs font-bold"
                                                : "text-[#5E6670] hover:bg-[#F8F9FA] hover:text-[#18191C]"
                                        }`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <Icon
                                                className={`w-4 h-4 shrink-0 transition-colors ${
                                                    isActive ? "text-[#0A65CC]" : "text-[#767E94]"
                                                }`}
                                            />
                                            <span className="truncate">{item.name}</span>
                                        </div>
                                        {item.badge > 0 && (
                                            <span
                                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                                    isActive
                                                        ? "bg-[#0A65CC] text-white"
                                                        : "bg-[#E8F1FF] text-[#0A65CC]"
                                                }`}
                                            >
                                                {item.badge}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>
                ))}
            </div>

            {/* Bottom Support/Version Pill */}
            <div className="mt-8 pt-4 border-t border-[#E4E5E8]">
                <div className="p-3 bg-[#F8F9FA] border border-[#E4E5E8] rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0BA02C] animate-pulse" />
                        <div>
                            <p className="text-[11px] font-bold text-[#18191C]">System Healthy</p>
                            <p className="text-[10px] text-[#767E94]">JobPilot v2.4.0</p>
                        </div>
                    </div>
                    <Link
                        href="/"
                        className="p-1.5 text-[#5E6670] hover:text-[#0A65CC] hover:bg-white rounded-md transition-colors"
                        title="View Public Site"
                    >
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Fixed Sidebar */}
            <aside className="hidden lg:block w-64 border-r border-[#E4E5E8] bg-white p-4 shrink-0 min-h-[calc(100vh-62px)]">
                {renderNavContent()}
            </aside>

            {/* Mobile / Tablet Slide-over Drawer */}
            {isMobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
                        onClick={() => setIsMobileOpen(false)}
                    />

                    {/* Drawer Content */}
                    <div className="relative w-72 max-w-[85vw] bg-white h-full p-5 flex flex-col justify-between z-50 shadow-2xl overflow-y-auto animate-in slide-in-from-left duration-200">
                        <div>
                            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E4E5E8]">
                                <div className="flex items-center gap-2">
                                    <ShieldCheckIcon className="w-5 h-5 text-[#0A65CC]" />
                                    <span className="text-sm font-bold text-[#18191C]">
                                        Admin Menu
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsMobileOpen(false)}
                                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                                >
                                    <XMarkIcon className="w-5 h-5" />
                                </button>
                            </div>

                            {renderNavContent()}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
