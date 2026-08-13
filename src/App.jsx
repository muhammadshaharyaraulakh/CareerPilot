import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { MOCK_CATEGORIES, MOCK_COMPANIES, MOCK_JOBS } from './data/mockData';

import Welcome from './Pages/Welcome';
import FindJob from './Pages/FindJob';
import JobDetails from './Pages/JobDetails';
import FindEmployers from './Pages/FindEmployers';
import CandidateDashboard from './Pages/CandidateDashboard';
import CompanyDashboard from './Pages/CompanyDashboard';
import CompanyProfile from './Pages/CompanyProfile';
import AdminDashboard from './Pages/AdminDashboard';
import AllBlogs from './Pages/AllBlogs';
import SingleBlog from './Pages/SingleBlog';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Faq from './Pages/Faq';
import ComingSoon from './Pages/ComingSoon';
import TermsOfService from './Pages/TermsOfService';
import NotFound from './Pages/NotFound';
import Forbidden from './Pages/Forbidden';

import Login from './Pages/Auth/Login';
import Register from './Pages/Auth/Register';
import ForgotPassword from './Pages/Auth/ForgotPassword';
import ResetPassword from './Pages/Auth/ResetPassword';
import VerifyEmail from './Pages/Auth/VerifyEmail';
import ConfirmPassword from './Pages/Auth/ConfirmPassword';
import Edit from './Pages/Profile/Edit';

function MainAppRoutes() {
    const { user } = useApp();
    const authProp = { user };

    return (
        <Routes>
            <Route path="/" element={
                <Welcome
                    auth={authProp}
                    categories={MOCK_CATEGORIES}
                    featuredCompanies={MOCK_COMPANIES}
                    featuredJobs={MOCK_JOBS}
                />
            } />
            <Route path="/find-job" element={<FindJob auth={authProp} />} />
            <Route path="/job-details/:id" element={<JobDetails auth={authProp} />} />
            <Route path="/find-employers" element={<FindEmployers auth={authProp} />} />
            <Route path="/company-profile" element={<CompanyProfile auth={authProp} />} />

            <Route path="/candidate-dashboard/*" element={<CandidateDashboard auth={authProp} />} />
            <Route path="/employer-dashboard/*" element={<CompanyDashboard auth={authProp} />} />
            <Route path="/admin-dashboard/*" element={<AdminDashboard auth={authProp} />} />

            <Route path="/blogs" element={<AllBlogs auth={authProp} />} />
            <Route path="/blog/:id" element={<SingleBlog auth={authProp} />} />
            <Route path="/about" element={<About auth={authProp} />} />
            <Route path="/contact" element={<Contact auth={authProp} />} />
            <Route path="/faq" element={<Faq auth={authProp} />} />
            <Route path="/terms" element={<TermsOfService auth={authProp} />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
            <Route path="/403" element={<Forbidden />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword token="demo-token" email="user@example.com" />} />
            <Route path="/verify-email" element={<VerifyEmail status="verification-link-sent" />} />
            <Route path="/confirm-password" element={<ConfirmPassword />} />
            <Route path="/profile" element={<Edit auth={authProp} mustVerifyEmail={false} status={null} />} />

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default function App() {
    return (
        <AppProvider>
            <MainAppRoutes />
        </AppProvider>
    );
}
