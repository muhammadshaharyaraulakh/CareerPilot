import React, { useState } from "react";
import {
    MagnifyingGlassIcon,
    CheckCircleIcon,
    XCircleIcon,
    StarIcon,
    BriefcaseIcon,
    FlagIcon,
    MapPinIcon,
    BanknotesIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";

export default function JobsModerationView() {
    const [filterTab, setFilterTab] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const [jobsList, setJobsList] = useState([
        {
            id: 101,
            title: "Senior UI UX Lead Designer",
            company: "Figma Design Studio",
            location: "San Francisco, USA (Remote)",
            salary: "$120,000 - $140,000 / year",
            postedDate: "Aug 01, 2026",
            status: "Pending Moderation",
            isFeatured: false,
        },
        {
            id: 102,
            title: "Senior Software Engineer (React / Laravel)",
            company: "TechCorp Global Solutions",
            location: "New York, USA",
            salary: "$130,000 - $160,000 / year",
            postedDate: "Jul 30, 2026",
            status: "Published",
            isFeatured: true,
        },
        {
            id: 103,
            title: "Digital Marketing Growth Specialist",
            company: "Instagram Media Inc",
            location: "London, UK",
            salary: "$80,000 - $95,000 / year",
            postedDate: "Jul 28, 2026",
            status: "Published",
            isFeatured: true,
        },
        {
            id: 104,
            title: "Data Science Analyst Lead",
            company: "Spotify Music Stream",
            location: "Stockholm, Sweden",
            salary: "$90,000 - $115,000 / year",
            postedDate: "Jul 25, 2026",
            status: "Pending Moderation",
            isFeatured: false,
        },
        {
            id: 105,
            title: "Fullstack Python Engineer",
            company: "CyberSecurity Labs",
            location: "Remote",
            salary: "$100,000 - $125,000 / year",
            postedDate: "Jul 20, 2026",
            status: "Flagged",
            isFeatured: false,
        },
    ]);

    const handleApprove = (id) => {
        setJobsList(
            jobsList.map((job) =>
                job.id === id ? { ...job, status: "Published" } : job
            )
        );
    };

    const handleReject = (id) => {
        setJobsList(jobsList.filter((job) => job.id !== id));
    };

    const handleToggleFeatured = (id) => {
        setJobsList(
            jobsList.map((job) =>
                job.id === id ? { ...job, isFeatured: !job.isFeatured } : job
            )
        );
    };

    const filteredJobs = jobsList.filter((job) => {
        const matchesFilter =
            filterTab === "All" ||
            (filterTab === "Pending" && job.status === "Pending Moderation") ||
            (filterTab === "Published" && job.status === "Published") ||
            (filterTab === "Featured" && job.isFeatured) ||
            (filterTab === "Flagged" && job.status === "Flagged");

        const matchesSearch =
            job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.company.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    return (
        <div className="bg-white border border-[#E4E5E8] rounded-xl p-4 sm:p-6 shadow-2xs">
            
            {/* View Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E4E5E8]">
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#18191C]">
                        Job Post Moderation & Featured Management
                    </h2>
                    <p className="text-xs text-[#767E94] mt-0.5">
                        Review employer job submissions, flag inappropriate listings, and feature top opportunities.
                    </p>
                </div>
                <div className="self-start sm:self-auto text-xs font-bold text-[#0A65CC] bg-[#E8F1FF] px-3.5 py-1.5 rounded-lg border border-[#CEE0F5]">
                    Total Active Jobs: {jobsList.length} Posts
                </div>
            </div>

            {/* Filter Pills and Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 mb-6">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {["All", "Pending", "Published", "Featured", "Flagged"].map((tab) => {
                        const count =
                            tab === "Pending"
                                ? jobsList.filter((j) => j.status === "Pending Moderation").length
                                : tab === "Published"
                                ? jobsList.filter((j) => j.status === "Published").length
                                : tab === "Featured"
                                ? jobsList.filter((j) => j.isFeatured).length
                                : tab === "Flagged"
                                ? jobsList.filter((j) => j.status === "Flagged").length
                                : null;

                        const isActive = filterTab === tab;
                        return (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setFilterTab(tab)}
                                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                                    isActive
                                        ? "bg-[#0A65CC] text-white shadow-2xs font-bold"
                                        : "bg-white border border-[#E4E5E8] text-[#5E6670] hover:border-[#0A65CC] hover:text-[#0A65CC]"
                                }`}
                            >
                                <span>{tab}</span>
                                {count !== null && count > 0 && (
                                    <span
                                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                                            isActive
                                                ? "bg-white/20 text-white"
                                                : "bg-[#E8F1FF] text-[#0A65CC]"
                                        }`}
                                    >
                                        {count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full md:w-72">
                    <MagnifyingGlassIcon className="w-4 h-4 text-[#767E94] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search job title or company..."
                        className="w-full h-10 pl-9 pr-3 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] placeholder-[#9199A3] focus:outline-none focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 transition-all"
                    />
                </div>
            </div>

            {/* Responsive Table Card */}
            <div className="overflow-x-auto border border-[#E4E5E8] rounded-xl shadow-2xs">
                <table className="w-full text-left border-collapse min-w-[760px]">
                    <thead>
                        <tr className="bg-[#F8F9FA] border-b border-[#E4E5E8] text-[11px] font-bold text-[#767E94] uppercase tracking-wider">
                            <th className="py-3.5 px-4">Job Title & Employer</th>
                            <th className="py-3.5 px-4">Location & Salary</th>
                            <th className="py-3.5 px-4">Date Posted</th>
                            <th className="py-3.5 px-4">Status</th>
                            <th className="py-3.5 px-4">Featured</th>
                            <th className="py-3.5 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E5E8] text-xs text-[#18191C]">
                        {filteredJobs.length > 0 ? (
                            filteredJobs.map((job) => (
                                <tr key={job.id} className="hover:bg-[#F8F9FA]/70 transition-colors">
                                    <td className="py-3.5 px-4">
                                        <div>
                                            <h4 className="font-bold text-[#18191C] text-sm hover:text-[#0A65CC] transition-colors">
                                                {job.title}
                                            </h4>
                                            <span className="text-[11px] text-[#0A65CC] font-semibold">
                                                {job.company}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-3.5 px-4">
                                        <div className="flex flex-col gap-0.5">
                                            <span className="font-medium text-[#18191C]">
                                                {job.location}
                                            </span>
                                            <span className="text-[11px] text-[#767E94]">
                                                {job.salary}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-3.5 px-4 text-[#5E6670] font-medium">
                                        {job.postedDate}
                                    </td>

                                    <td className="py-3.5 px-4">
                                        {job.status === "Published" && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#E7F6EA] text-[#0BA02C] border border-[#B5E8C0] text-[11px] font-bold rounded-full">
                                                <CheckCircleIcon className="w-3.5 h-3.5" /> Published
                                            </span>
                                        )}
                                        {job.status === "Pending Moderation" && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFF6E6] text-[#F7A531] border border-[#FFE3B3] text-[11px] font-bold rounded-full">
                                                <ClockIcon className="w-3.5 h-3.5" /> Pending Review
                                            </span>
                                        )}
                                        {job.status === "Flagged" && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFF0F0] text-[#E05151] border border-[#FAD0D0] text-[11px] font-bold rounded-full">
                                                <FlagIcon className="w-3.5 h-3.5" /> Flagged
                                            </span>
                                        )}
                                    </td>

                                    <td className="py-3.5 px-4">
                                        <button
                                            type="button"
                                            onClick={() => handleToggleFeatured(job.id)}
                                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-all cursor-pointer border ${
                                                job.isFeatured
                                                    ? "bg-[#FFF6E6] text-[#F7A531] border-[#FFE3B3]"
                                                    : "bg-[#F8F9FA] text-[#767E94] border-[#E4E5E8] hover:border-[#F7A531] hover:text-[#F7A531]"
                                            }`}
                                        >
                                            <StarIcon
                                                className={`w-3.5 h-3.5 ${
                                                    job.isFeatured ? "fill-current" : ""
                                                }`}
                                            />
                                            {job.isFeatured ? "Featured" : "Standard"}
                                        </button>
                                    </td>

                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                        <div className="flex items-center justify-end gap-2">
                                            {job.status !== "Published" && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleApprove(job.id)}
                                                    className="px-3 py-1.5 bg-[#0BA02C] hover:bg-[#098223] text-white text-[11px] font-bold rounded-md transition-colors cursor-pointer shadow-2xs"
                                                >
                                                    Publish
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleReject(job.id)}
                                                className="px-3 py-1.5 bg-white border border-[#E4E5E8] text-[#E05151] hover:bg-[#FFF0F0] hover:border-[#FAD0D0] text-[11px] font-semibold rounded-md transition-colors cursor-pointer"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="py-10 text-center text-[#767E94]">
                                    No job posts match your criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
