import React, { useState } from "react";
import {
    BanknotesIcon,
    ArrowTrendingUpIcon,
    ArrowDownTrayIcon,
    CheckCircleIcon,
    MagnifyingGlassIcon,
    CreditCardIcon,
} from "@heroicons/react/24/outline";

export default function SubscriptionsRevenueView() {
    const [searchQuery, setSearchQuery] = useState("");

    const paymentLogs = [
        {
            id: "INV-9021",
            company: "Figma Design Studio",
            plan: "Premium Plan ($299/mo)",
            amount: "$299.00",
            gateway: "Stripe",
            date: "Aug 02, 2026",
            status: "Paid",
        },
        {
            id: "INV-9020",
            company: "Instagram Media Inc",
            plan: "Enterprise Plan ($599/mo)",
            amount: "$599.00",
            gateway: "Stripe",
            date: "Jul 31, 2026",
            status: "Paid",
        },
        {
            id: "INV-9019",
            company: "TechCorp Global Solutions",
            plan: "Enterprise Plan ($599/mo)",
            amount: "$599.00",
            gateway: "PayPal",
            date: "Jul 29, 2026",
            status: "Paid",
        },
        {
            id: "INV-9018",
            company: "Spotify Music Stream",
            plan: "Standard Plan ($99/mo)",
            amount: "$99.00",
            gateway: "Stripe",
            date: "Jul 25, 2026",
            status: "Paid",
        },
    ];

    const filteredLogs = paymentLogs.filter(
        (log) =>
            log.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            log.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-6">
            
            {/* Revenue Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                <div className="bg-white border border-[#E4E5E8] rounded-xl p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-[#767E94]">
                                Gross Recurring Revenue
                            </span>
                            <div className="w-8 h-8 rounded-lg bg-[#E8F1FF] text-[#0A65CC] flex items-center justify-center">
                                <BanknotesIcon className="w-4 h-4" />
                            </div>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#18191C] tracking-tight mb-1">
                            $48,250.00
                        </h3>
                    </div>
                    <p className="text-[11px] text-[#0BA02C] font-semibold flex items-center gap-1 mt-2">
                        <ArrowTrendingUpIcon className="w-3.5 h-3.5" /> +14.2% from last month
                    </p>
                </div>

                <div className="bg-white border border-[#E4E5E8] rounded-xl p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-[#767E94]">
                                Active Subscriptions
                            </span>
                            <div className="w-8 h-8 rounded-lg bg-[#E7F6EA] text-[#0BA02C] flex items-center justify-center">
                                <CreditCardIcon className="w-4 h-4" />
                            </div>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#18191C] tracking-tight mb-1">
                            840 Companies
                        </h3>
                    </div>
                    <p className="text-[11px] text-[#5E6670] font-medium mt-2">
                        Standard, Premium & Enterprise Tiers
                    </p>
                </div>

                <div className="bg-white border border-[#E4E5E8] rounded-xl p-5 shadow-2xs flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-[#767E94]">
                                Average Revenue Per User (ARPU)
                            </span>
                            <div className="w-8 h-8 rounded-lg bg-[#FFF6E6] text-[#F7A531] flex items-center justify-center">
                                <ArrowTrendingUpIcon className="w-4 h-4" />
                            </div>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#18191C] tracking-tight mb-1">
                            $142.50 / mo
                        </h3>
                    </div>
                    <p className="text-[11px] text-[#0BA02C] font-semibold flex items-center gap-1 mt-2">
                        <ArrowTrendingUpIcon className="w-3.5 h-3.5" /> Strong Retention Rate (96.8%)
                    </p>
                </div>
            </div>

            {/* Transactions Table Card */}
            <div className="bg-white border border-[#E4E5E8] rounded-xl p-4 sm:p-6 shadow-2xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E4E5E8]">
                    <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#18191C]">
                            Recent Payment Transactions & Billing Logs
                        </h3>
                        <p className="text-xs text-[#767E94] mt-0.5">
                            Real-time transaction records from Stripe and PayPal payment gateways.
                        </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <div className="relative">
                            <MagnifyingGlassIcon className="w-4 h-4 text-[#767E94] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search invoice or company..."
                                className="h-9 pl-9 pr-3 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] placeholder-[#9199A3] focus:outline-none focus:bg-white focus:border-[#0A65CC]"
                            />
                        </div>

                        <button
                            type="button"
                            className="px-3 py-2 bg-[#F8F9FA] hover:bg-gray-100 border border-[#E4E5E8] text-xs font-semibold text-[#5E6670] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
                        >
                            <ArrowDownTrayIcon className="w-4 h-4" />
                            <span className="hidden sm:inline">Export</span>
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto border border-[#E4E5E8] rounded-xl shadow-2xs">
                    <table className="w-full text-left border-collapse min-w-[720px]">
                        <thead>
                            <tr className="bg-[#F8F9FA] border-b border-[#E4E5E8] text-[11px] font-bold text-[#767E94] uppercase tracking-wider">
                                <th className="py-3.5 px-4">Invoice ID</th>
                                <th className="py-3.5 px-4">Employer Company</th>
                                <th className="py-3.5 px-4">Plan Purchased</th>
                                <th className="py-3.5 px-4">Gateway</th>
                                <th className="py-3.5 px-4">Date</th>
                                <th className="py-3.5 px-4">Amount</th>
                                <th className="py-3.5 px-4 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E4E5E8] text-xs text-[#18191C]">
                            {filteredLogs.map((log) => (
                                <tr key={log.id} className="hover:bg-[#F8F9FA]/70 transition-colors">
                                    <td className="py-3.5 px-4 font-mono font-bold text-[#0A65CC]">
                                        {log.id}
                                    </td>
                                    <td className="py-3.5 px-4 font-bold text-[#18191C]">
                                        {log.company}
                                    </td>
                                    <td className="py-3.5 px-4">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-[#E8F1FF] text-[#0A65CC]">
                                            {log.plan}
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-4 text-[#5E6670] font-medium">
                                        {log.gateway}
                                    </td>
                                    <td className="py-3.5 px-4 text-[#5E6670]">
                                        {log.date}
                                    </td>
                                    <td className="py-3.5 px-4 font-bold text-[#18191C]">
                                        {log.amount}
                                    </td>
                                    <td className="py-3.5 px-4 text-right">
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#E7F6EA] text-[#0BA02C] border border-[#B5E8C0] text-[11px] font-bold rounded-full">
                                            <CheckCircleIcon className="w-3.5 h-3.5" /> {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
