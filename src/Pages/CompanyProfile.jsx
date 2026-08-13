import React, { useState, useEffect } from "react";
import { Head } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";


import CompanyProfileHeader from "@/Components/CompanyProfile/CompanyProfileHeader";
import CompanyProfileTabs from "@/Components/CompanyProfile/CompanyProfileTabs";
import CompanyInfoTab from "@/Components/CompanyProfile/CompanyInfoTab";
import FoundingInfoTab from "@/Components/CompanyProfile/FoundingInfoTab";
import SocialMediaProfileTab from "@/Components/CompanyProfile/SocialMediaProfileTab";
import ContactTab from "@/Components/CompanyProfile/ContactTab";
import CompletionStep from "@/Components/CompanyProfile/CompletionStep";
import CompanyProfileFooter from "@/Components/CompanyProfile/CompanyProfileFooter";

export default function CompanyProfile() {
    const [activeTab, setActiveTab] = useState("company_info");
    const [isLoading, setIsLoading] = useState(true);
    const [serverPercentages, setServerPercentages] = useState(null);

    const [formData, setFormData] = useState({
        companyName: "",
        aboutUs: "",
        logoFile: null,
        logoPreview: null,
        bannerFile: null,
        bannerPreview: null,
        organizationType: "",
        industryType: "",
        teamSize: "",
        establishmentYear: "",
        website: "",
        vision: "",
        socialLinks: [
            { platform: "Facebook", url: "" },
            { platform: "Twitter", url: "" },
            { platform: "LinkedIn", url: "" },
        ],
        address: "",
        phone: "",
        email: "",
    });

    useEffect(() => {
        fetchCompanyProfile();
    }, []);

    const fetchCompanyProfile = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get("/company/profile");
            if (res.data?.success && res.data?.data) {
                const { company, social_links, percentages } = res.data.data;
                setFormData((prev) => ({
                    ...prev,
                    companyName: company.name || "",
                    aboutUs: company.about || "",
                    logoPreview: company.logo || null,
                    bannerPreview: company.banner || null,
                    organizationType: company.organization_type || "",
                    industryType: company.industry_type || "",
                    teamSize: company.team_size || "",
                    establishmentYear: company.founded_year || "",
                    website: company.website || "",
                    vision: company.vision || "",
                    socialLinks:
                        social_links && social_links.length > 0
                            ? social_links
                            : [
                                  { platform: "Facebook", url: "" },
                                  { platform: "Twitter", url: "" },
                                  { platform: "LinkedIn", url: "" },
                              ],
                    address: company.location || "",
                    phone: company.phone || "",
                    email: company.email || "",
                }));

                if (percentages) {
                    setServerPercentages(percentages);
                }
            }
        } catch (error) {
            console.error("Error fetching company profile:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateFormData = (newFields) => {
        setFormData((prev) => ({ ...prev, ...newFields }));
    };

    
    const isTabAccessible = (targetTab) => {
        const tabsOrder = ["company_info", "founding_info", "social_media", "contact"];
        const currentIndex = tabsOrder.indexOf(activeTab);
        const targetIndex = tabsOrder.indexOf(targetTab);

        if (targetIndex <= currentIndex) return true;

        
        const step1Done =
            !!formData.companyName?.trim() &&
            !!formData.aboutUs?.trim() &&
            (!!formData.logoPreview || !!formData.logoFile) &&
            (!!formData.bannerPreview || !!formData.bannerFile);

        if (targetIndex === 1 && !step1Done) return false;

        
        const step2Done =
            step1Done &&
            !!formData.organizationType?.trim() &&
            !!formData.industryType?.trim() &&
            !!formData.teamSize?.trim() &&
            !!formData.establishmentYear?.trim() &&
            !!formData.website?.trim() &&
            !!formData.vision?.trim();

        if (targetIndex === 2 && !step2Done) return false;

        
        const validLinks = (formData.socialLinks || []).filter(
            (link) => link.url?.trim()
        ).length;
        const step3Done = step2Done && validLinks >= 1;

        if (targetIndex === 3 && !step3Done) return false;

        return true;
    };

    
    const getProgressPercentage = () => {
        if (activeTab === "completed") return 100;

        let s1 = 0;
        if (formData.companyName?.trim()) s1 += 10;
        if (formData.aboutUs?.trim()) s1 += 5;
        if (formData.logoPreview || formData.logoFile) s1 += 5;
        if (formData.bannerPreview || formData.bannerFile) s1 += 5;

        let s2 = 0;
        if (formData.organizationType?.trim()) s2 += 5;
        if (formData.industryType?.trim()) s2 += 5;
        if (formData.teamSize?.trim()) s2 += 5;
        if (formData.establishmentYear?.trim()) s2 += 4;
        if (formData.website?.trim()) s2 += 3;
        if (formData.vision?.trim()) s2 += 3;

        let s3 = 0;
        const validLinks = (formData.socialLinks || []).filter((link) =>
            link.url?.trim()
        ).length;
        if (validLinks >= 1) s3 += 15;
        if (validLinks >= 2) s3 += 5;
        if (validLinks >= 3) s3 += 5;

        let s4 = 0;
        if (formData.address?.trim()) s4 += 10;
        if (formData.phone?.trim()) s4 += 10;
        if (formData.email?.trim()) s4 += 5;

        const dynamicTotal = Math.min(100, s1 + s2 + s3 + s4);
        const serverTotal = serverPercentages?.total || 0;

        return Math.max(dynamicTotal, serverTotal);
    };

    const handleNextTab = () => {
        if (activeTab === "company_info") setActiveTab("founding_info");
        else if (activeTab === "founding_info") setActiveTab("social_media");
        else if (activeTab === "social_media") setActiveTab("contact");
        else if (activeTab === "contact") setActiveTab("completed");
    };

    const handlePrevTab = () => {
        if (activeTab === "founding_info") setActiveTab("company_info");
        else if (activeTab === "social_media") setActiveTab("founding_info");
        else if (activeTab === "contact") setActiveTab("social_media");
    };

    const handleComplete = () => {
        setActiveTab("completed");
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans text-[#18191C] antialiased">
            <Head title="Company Profile Setup" />

            {}
            <CompanyProfileHeader progress={getProgressPercentage()} />

            {}
            <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center">
                {isLoading ? (
                    <div className="w-full py-20 flex flex-col items-center justify-center">
                        <div className="w-10 h-10 border-4 border-[#0A65CC] border-t-transparent rounded-full animate-spin mb-4" />
                        <p className="text-xs sm:text-sm text-[#767E94]">Loading company profile...</p>
                    </div>
                ) : activeTab !== "completed" ? (
                    <div className="w-full">
                        {}
                        <CompanyProfileTabs
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                            isTabAccessible={isTabAccessible}
                        />

                        {}
                        <div className="mt-6 sm:mt-8">
                            <AnimatePresence mode="wait">
                                {activeTab === "company_info" && (
                                    <motion.div
                                        key="company_info"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <CompanyInfoTab
                                            formData={formData}
                                            updateFormData={updateFormData}
                                            onNext={handleNextTab}
                                            setServerPercentages={setServerPercentages}
                                        />
                                    </motion.div>
                                )}

                                {activeTab === "founding_info" && (
                                    <motion.div
                                        key="founding_info"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <FoundingInfoTab
                                            formData={formData}
                                            updateFormData={updateFormData}
                                            onNext={handleNextTab}
                                            onPrev={handlePrevTab}
                                            setServerPercentages={setServerPercentages}
                                        />
                                    </motion.div>
                                )}

                                {activeTab === "social_media" && (
                                    <motion.div
                                        key="social_media"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <SocialMediaProfileTab
                                            formData={formData}
                                            updateFormData={updateFormData}
                                            onNext={handleNextTab}
                                            onPrev={handlePrevTab}
                                            setServerPercentages={setServerPercentages}
                                        />
                                    </motion.div>
                                )}

                                {activeTab === "contact" && (
                                    <motion.div
                                        key="contact"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ContactTab
                                            formData={formData}
                                            updateFormData={updateFormData}
                                            onPrev={handlePrevTab}
                                            onComplete={handleComplete}
                                            setServerPercentages={setServerPercentages}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                ) : (
                    
                    <div className="w-full my-auto">
                        <CompletionStep />
                    </div>
                )}
            </main>

            {}
            <CompanyProfileFooter />
        </div>
    );
}
