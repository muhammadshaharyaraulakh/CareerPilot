import React, { useState } from "react";
import {
    MagnifyingGlassIcon,
    CheckCircleIcon,
    XCircleIcon,
    DocumentTextIcon,
    PlusIcon,
    EyeIcon,
    TrashIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";

export default function BlogModerationView() {
    const [filterTab, setFilterTab] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const [newTitle, setNewTitle] = useState("");
    const [newCategory, setNewCategory] = useState("Graphics & Design");
    const [newAuthor, setNewAuthor] = useState("Editorial Team");
    const [newContent, setNewContent] = useState("");

    const [blogsList, setBlogsList] = useState([
        {
            id: 1,
            title: "20 cool fonts for web and graphic design",
            author: "Kevin Gilbert",
            category: "Graphics & Design",
            date: "Nov 12, 2021",
            status: "Pending Approval",
            image: null,
        },
        {
            id: 2,
            title: "Great Software Engineer Resume Examples that Work in 2026",
            author: "Sarah Jenkins",
            category: "Code & Programming",
            date: "Jul 28, 2026",
            status: "Published",
            image: null,
        },
        {
            id: 3,
            title: "How to Ace Your Tech Interview with Confidence and Style",
            author: "Alex Morgan",
            category: "Career Guidance",
            date: "Jul 22, 2026",
            status: "Published",
            image: null,
        },
        {
            id: 4,
            title: "Top 10 High Paying Remote Careers Across Tech and Finance",
            author: "David Chen",
            category: "Finance & Accounting",
            date: "Jul 18, 2026",
            status: "Pending Approval",
            image: null,
        },
    ]);

    const handleApproveBlog = (id) => {
        setBlogsList(
            blogsList.map((blog) =>
                blog.id === id ? { ...blog, status: "Published" } : blog
            )
        );
    };

    const handleDeleteBlog = (id) => {
        setBlogsList(blogsList.filter((blog) => blog.id !== id));
    };

    const handleCreateBlog = (e) => {
        e.preventDefault();
        if (!newTitle.trim()) return;
        const newBlogItem = {
            id: Date.now(),
            title: newTitle,
            author: newAuthor || "Editorial Team",
            category: newCategory,
            date: "Just Now",
            status: "Published",
            image: null,
        };
        setBlogsList([newBlogItem, ...blogsList]);
        setNewTitle("");
        setNewContent("");
        setIsCreateModalOpen(false);
    };

    const filteredBlogs = blogsList.filter((blog) => {
        const matchesFilter =
            filterTab === "All" ||
            (filterTab === "Pending" && blog.status === "Pending Approval") ||
            (filterTab === "Published" && blog.status === "Published");

        const matchesSearch =
            blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            blog.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
            blog.category.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    return (
        <div className="bg-white border border-[#E4E5E8] rounded-xl p-4 sm:p-6 shadow-2xs">
            
            {/* View Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E4E5E8]">
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#18191C]">
                        Blog Moderation & Article Publishing
                    </h2>
                    <p className="text-xs text-[#767E94] mt-0.5">
                        Review community submissions, approve featured guides, or draft new articles.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(true)}
                    className="self-start sm:self-auto px-4 py-2 bg-[#0A65CC] hover:bg-[#0852A8] text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer"
                >
                    <PlusIcon className="w-4 h-4" />
                    <span>Publish Article</span>
                </button>
            </div>

            {/* Filter Pills and Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 mb-6">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {["All", "Pending", "Published"].map((tab) => {
                        const count =
                            tab === "Pending"
                                ? blogsList.filter((b) => b.status === "Pending Approval").length
                                : tab === "Published"
                                ? blogsList.filter((b) => b.status === "Published").length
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
                        placeholder="Search blog title or category..."
                        className="w-full h-10 pl-9 pr-3 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] placeholder-[#9199A3] focus:outline-none focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 transition-all"
                    />
                </div>
            </div>

            {/* Responsive Table Card */}
            <div className="overflow-x-auto border border-[#E4E5E8] rounded-xl shadow-2xs">
                <table className="w-full text-left border-collapse min-w-[760px]">
                    <thead>
                        <tr className="bg-[#F8F9FA] border-b border-[#E4E5E8] text-[11px] font-bold text-[#767E94] uppercase tracking-wider">
                            <th className="py-3.5 px-4">Article Title</th>
                            <th className="py-3.5 px-4">Author</th>
                            <th className="py-3.5 px-4">Category</th>
                            <th className="py-3.5 px-4">Date</th>
                            <th className="py-3.5 px-4">Status</th>
                            <th className="py-3.5 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E5E8] text-xs text-[#18191C]">
                        {filteredBlogs.length > 0 ? (
                            filteredBlogs.map((blog) => (
                                <tr key={blog.id} className="hover:bg-[#F8F9FA]/70 transition-colors">
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-[#E8F1FF] border border-[#CEE0F5] flex items-center justify-center shrink-0 text-[#0A65CC]">
                                                <DocumentTextIcon className="w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-[#18191C] line-clamp-2 max-w-sm hover:text-[#0A65CC] transition-colors">
                                                {blog.title}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-3.5 px-4 text-[#5E6670] font-medium">
                                        {blog.author}
                                    </td>

                                    <td className="py-3.5 px-4">
                                        <span className="px-2.5 py-1 bg-[#E8F1FF] text-[#0A65CC] text-[11px] font-semibold rounded-md border border-[#CEE0F5]">
                                            {blog.category}
                                        </span>
                                    </td>

                                    <td className="py-3.5 px-4 text-[#5E6670] font-medium">
                                        {blog.date}
                                    </td>

                                    <td className="py-3.5 px-4">
                                        {blog.status === "Published" ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#E7F6EA] text-[#0BA02C] border border-[#B5E8C0] text-[11px] font-bold rounded-full">
                                                <CheckCircleIcon className="w-3.5 h-3.5" /> Published
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FFF6E6] text-[#F7A531] border border-[#FFE3B3] text-[11px] font-bold rounded-full">
                                                <ClockIcon className="w-3.5 h-3.5" /> Pending Review
                                            </span>
                                        )}
                                    </td>

                                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                        <div className="flex items-center justify-end gap-2">
                                            {blog.status !== "Published" && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleApproveBlog(blog.id)}
                                                    className="px-3 py-1.5 bg-[#0BA02C] hover:bg-[#098223] text-white text-[11px] font-bold rounded-md transition-colors cursor-pointer shadow-2xs"
                                                >
                                                    Approve
                                                </button>
                                            )}
                                            <a
                                                href="/blog/1"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-1.5 text-[#0A65CC] hover:bg-[#E8F1FF] border border-[#CEE0F5] rounded-md transition-colors inline-flex items-center justify-center"
                                                title="Preview Article"
                                            >
                                                <EyeIcon className="w-4 h-4" />
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteBlog(blog.id)}
                                                className="p-1.5 text-[#E05151] hover:bg-[#FFF0F0] border border-[#E4E5E8] hover:border-[#FAD0D0] rounded-md transition-colors cursor-pointer"
                                                title="Delete Blog"
                                            >
                                                <TrashIcon className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="py-10 text-center text-[#767E94]">
                                    No blogs match your filter.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create Blog Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
                        onClick={() => setIsCreateModalOpen(false)}
                    />
                    <div className="relative bg-white rounded-2xl border border-[#E4E5E8] shadow-2xl w-full max-w-xl p-6 z-50 animate-in fade-in zoom-in-95 duration-150">
                        <h3 className="text-lg font-bold text-[#18191C] mb-1">
                            Publish New Editorial Article
                        </h3>
                        <p className="text-xs text-[#767E94] mb-5">
                            Create and push a new official post to the JobPilot blog stream.
                        </p>

                        <form onSubmit={handleCreateBlog} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-[#18191C] mb-1">
                                    Blog Title
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    placeholder="Enter compelling article title..."
                                    className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 focus:outline-none transition-all"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#18191C] mb-1">
                                        Category
                                    </label>
                                    <select
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                        className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 focus:outline-none transition-all"
                                    >
                                        <option value="Graphics & Design">Graphics & Design</option>
                                        <option value="Code & Programming">Code & Programming</option>
                                        <option value="Digital Marketing">Digital Marketing</option>
                                        <option value="Finance & Accounting">Finance & Accounting</option>
                                        <option value="Career Guidance">Career Guidance</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#18191C] mb-1">
                                        Author Name
                                    </label>
                                    <input
                                        type="text"
                                        value={newAuthor}
                                        onChange={(e) => setNewAuthor(e.target.value)}
                                        placeholder="Editorial Team"
                                        className="w-full h-11 px-3.5 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 focus:outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-[#18191C] mb-1">
                                    Article Content
                                </label>
                                <textarea
                                    rows={5}
                                    value={newContent}
                                    onChange={(e) => setNewContent(e.target.value)}
                                    placeholder="Write full blog article body content here..."
                                    className="w-full p-3.5 bg-[#F8F9FA] border border-[#E4E5E8] rounded-lg text-xs text-[#18191C] focus:bg-white focus:border-[#0A65CC] focus:ring-2 focus:ring-[#0A65CC]/10 focus:outline-none transition-all"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                                <button
                                    type="button"
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="px-4 py-2.5 bg-white border border-[#E4E5E8] text-xs font-semibold text-[#5E6670] rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2.5 bg-[#0A65CC] hover:bg-[#0852A8] text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors cursor-pointer"
                                >
                                    Publish Article Immediately
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
