import React, { createContext, useContext, useState } from 'react';
import { MOCK_USER, MOCK_JOBS, MOCK_COMPANIES, MOCK_BLOGS } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(MOCK_USER);
    const [jobs, setJobs] = useState(MOCK_JOBS);
    const [companies, setCompanies] = useState(MOCK_COMPANIES);
    const [blogs, setBlogs] = useState(MOCK_BLOGS);
    const [bookmarkedJobIds, setBookmarkedJobIds] = useState([1, 4]);
    const [appliedJobIds, setAppliedJobIds] = useState([2]);
    const [toastMessage, setToastMessage] = useState(null);

    const switchRole = (newRole) => {
        setUser(prev => ({
            ...prev,
            role: newRole,
            name: newRole === 'admin' ? 'System Administrator' : (newRole === 'employer' ? 'TechCorp HR Team' : 'Alex Morgan')
        }));
        showToast(`Switched view role to: ${newRole.toUpperCase()}`);
    };

    const toggleBookmark = (jobId) => {
        setBookmarkedJobIds(prev =>
            prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
        );
        showToast(bookmarkedJobIds.includes(jobId) ? 'Removed job from bookmarks' : 'Job saved to bookmarks!');
    };

    const applyToJob = (jobId) => {
        if (!appliedJobIds.includes(jobId)) {
            setAppliedJobIds(prev => [...prev, jobId]);
            showToast('Application submitted successfully!');
        } else {
            showToast('You have already applied for this job.');
        }
    };

    const showToast = (message, type = 'success') => {
        setToastMessage({ message, type });
        setTimeout(() => setToastMessage(null), 3500);
    };

    return (
        <AppContext.Provider value={{
            user,
            setUser,
            jobs,
            setJobs,
            companies,
            setCompanies,
            blogs,
            setBlogs,
            bookmarkedJobIds,
            toggleBookmark,
            appliedJobIds,
            applyToJob,
            switchRole,
            toastMessage,
            showToast
        }}>
            {children}

            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-[#0A65CC] text-white px-5 py-3 rounded-lg shadow-xl font-medium text-sm animate-bounce flex items-center gap-2">
                    <span>✨ {toastMessage.message}</span>
                </div>
            )}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
