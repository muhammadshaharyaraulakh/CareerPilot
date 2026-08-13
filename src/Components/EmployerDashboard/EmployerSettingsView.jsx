import React, { useState, useEffect, useRef } from "react";
import {
    User,
    Users,
    Globe,
    Settings,
    CloudUpload,
    Check,
    Mail,
    Eye,
    EyeOff,
    XCircle,
    ChevronDown,
    Loader2,
    AlertCircle,
} from "lucide-react";
import DatePickerInput from "@/Components/CompanyProfile/DatePickerInput";
import DeleteConfirmationModal from "@/Components/DeleteConfirmationModal";
import axios from "axios";

export default function EmployerSettingsView() {
    const [activeTab, setActiveTab] = useState("company"); 
    const [isLoading, setIsLoading] = useState(true);
    const [showSuccessMsg, setShowSuccessMsg] = useState(false);
    const [successText, setSuccessText] = useState("Settings changes saved successfully!");
    const [isSaving, setIsSaving] = useState(false);

    
    const [errors, setErrors] = useState({});

    
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);
    const [deletePassword, setDeletePassword] = useState("");

    
    const logoInputRef = useRef(null);
    const bannerInputRef = useRef(null);
    const [logoPreview, setLogoPreview] = useState(null);
    const [bannerPreview, setBannerPreview] = useState(null);
    const [isUploadingLogo, setIsUploadingLogo] = useState(false);
    const [isUploadingBanner, setIsUploadingBanner] = useState(false);

    
    const [companyInfo, setCompanyInfo] = useState({
        companyName: "",
        aboutUs: "",
    });

    const [foundingInfo, setFoundingInfo] = useState({
        organizationType: "",
        industryType: "",
        teamSize: "",
        establishmentYear: "",
        companyWebsite: "",
        vision: "",
    });

    const [socialInfo, setSocialInfo] = useState({
        facebook: "",
        twitter: "",
        linkedin: "",
        instagram: "",
        youtube: "",
    });

    
    const [accountInfo, setAccountInfo] = useState({
        mapLocation: "",
        countryCode: "+92",
        phone: "",
        email: "",
    });

    
    const [passwordInfo, setPasswordInfo] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    
    useEffect(() => {
        fetchCompanyProfile();
    }, []);

    const fetchCompanyProfile = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get("/company/profile");
            if (res.data?.success && res.data?.data) {
                const { company, social_links } = res.data.data;

                
                setCompanyInfo({
                    companyName: company.name || "",
                    aboutUs: company.about || "",
                });
                setLogoPreview(company.logo || null);
                setBannerPreview(company.banner || null);

                
                setFoundingInfo({
                    organizationType: company.organization_type || "",
                    industryType: company.industry_type || "",
                    teamSize: company.team_size || "",
                    establishmentYear: company.founded_year || "",
                    companyWebsite: company.website || "",
                    vision: company.vision || "",
                });

                
                const sObj = {
                    facebook: "",
                    twitter: "",
                    linkedin: "",
                    instagram: "",
                    youtube: "",
                };
                if (Array.isArray(social_links)) {
                    social_links.forEach((item) => {
                        const plat = (item.platform || "").toLowerCase();
                        if (plat.includes("facebook")) sObj.facebook = item.url || "";
                        else if (plat.includes("twitter") || plat.includes("x")) sObj.twitter = item.url || "";
                        else if (plat.includes("linkedin")) sObj.linkedin = item.url || "";
                        else if (plat.includes("instagram")) sObj.instagram = item.url || "";
                        else if (plat.includes("youtube")) sObj.youtube = item.url || "";
                    });
                }
                setSocialInfo(sObj);

                
                setAccountInfo((prev) => ({
                    ...prev,
                    mapLocation: company.location || "",
                    phone: company.phone || "",
                    email: company.email || "",
                }));
            }
        } catch (err) {
            console.error("Error fetching company settings profile:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const triggerSuccessMessage = (msg = "Settings changes saved successfully!") => {
        setSuccessText(msg);
        setShowSuccessMsg(true);
        setTimeout(() => setShowSuccessMsg(false), 3000);
    };

    
    const handleLogoSelect = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            setErrors((prev) => ({ ...prev, logo: "Logo photo size must be less than 10 MB" }));
            return;
        }

        setErrors((prev) => ({ ...prev, logo: null }));
        const localUrl = URL.createObjectURL(file);
        setLogoPreview(localUrl);

        try {
            setIsUploadingLogo(true);
            const data = new FormData();
            data.append("logo", file);

            const res = await axios.post("/company/profile/images", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (res.data?.success) {
                setLogoPreview(res.data.data.company.logo);
                triggerSuccessMessage("Logo updated successfully!");
            }
        } catch (error) {
            console.error("Failed to upload logo:", error);
            const msg = error.response?.data?.errors?.logo?.[0] || error.response?.data?.message || "Failed to upload logo";
            setErrors((prev) => ({ ...prev, logo: msg }));
        } finally {
            setIsUploadingLogo(false);
        }
    };

    const handleBannerSelect = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            setErrors((prev) => ({ ...prev, banner: "Banner image size must be less than 10 MB" }));
            return;
        }

        setErrors((prev) => ({ ...prev, banner: null }));
        const localUrl = URL.createObjectURL(file);
        setBannerPreview(localUrl);

        try {
            setIsUploadingBanner(true);
            const data = new FormData();
            data.append("banner", file);

            const res = await axios.post("/company/profile/images", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (res.data?.success) {
                setBannerPreview(res.data.data.company.banner);
                triggerSuccessMessage("Banner updated successfully!");
            }
        } catch (error) {
            console.error("Failed to upload banner:", error);
            const msg = error.response?.data?.errors?.banner?.[0] || error.response?.data?.message || "Failed to upload banner";
            setErrors((prev) => ({ ...prev, banner: msg }));
        } finally {
            setIsUploadingBanner(false);
        }
    };

    const handleRemoveLogo = async () => {
        setLogoPreview(null);
        try {
            const res = await axios.post("/company/profile/images", { delete_type: "logo" });
            if (res.data?.success) triggerSuccessMessage("Logo removed");
        } catch (error) {
            console.error("Failed to remove logo:", error);
        }
    };

    const handleRemoveBanner = async () => {
        setBannerPreview(null);
        try {
            const res = await axios.post("/company/profile/images", { delete_type: "banner" });
            if (res.data?.success) triggerSuccessMessage("Banner removed");
        } catch (error) {
            console.error("Failed to remove banner:", error);
        }
    };

    

    
    const handleCompanyInfoSave = async (e) => {
        e.preventDefault();
        setErrors({});

        if (!companyInfo.companyName.trim()) {
            setErrors({ companyName: "Company name is required." });
            return;
        }

        try {
            setIsSaving(true);
            const res = await axios.post("/company/profile/update", {
                companyName: companyInfo.companyName,
                aboutUs: companyInfo.aboutUs,
            });

            if (res.data?.success) {
                triggerSuccessMessage("Company Info updated successfully!");
            }
        } catch (error) {
            console.error("Failed to save Company Info:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSaving(false);
        }
    };

    
    const handleFoundingInfoSave = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            setIsSaving(true);
            const res = await axios.post("/company/profile/update", {
                organizationType: foundingInfo.organizationType,
                industryType: foundingInfo.industryType,
                teamSize: foundingInfo.teamSize,
                establishmentYear: foundingInfo.establishmentYear,
                website: foundingInfo.companyWebsite,
                vision: foundingInfo.vision,
            });

            if (res.data?.success) {
                triggerSuccessMessage("Founding Info updated successfully!");
            }
        } catch (error) {
            console.error("Failed to save Founding Info:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSaving(false);
        }
    };

    
    const handleSocialInfoSave = async (e) => {
        e.preventDefault();
        setErrors({});

        const socialArray = [
            { platform: "Facebook", url: socialInfo.facebook },
            { platform: "Twitter", url: socialInfo.twitter },
            { platform: "LinkedIn", url: socialInfo.linkedin },
            { platform: "Instagram", url: socialInfo.instagram },
            { platform: "YouTube", url: socialInfo.youtube },
        ];

        try {
            setIsSaving(true);
            const res = await axios.post("/company/profile/update", {
                socialLinks: socialArray,
            });

            if (res.data?.success) {
                triggerSuccessMessage("Social Media profile links updated successfully!");
            }
        } catch (error) {
            console.error("Failed to save Social Links:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSaving(false);
        }
    };

    
    const handleContactSave = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            setIsSaving(true);
            const res = await axios.post("/company/profile/update", {
                address: accountInfo.mapLocation,
                phone: accountInfo.phone,
                email: accountInfo.email,
            });

            if (res.data?.success) {
                triggerSuccessMessage("Contact Information updated successfully!");
            }
        } catch (error) {
            console.error("Failed to save Contact Info:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSaving(false);
        }
    };

    
    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        setErrors({});

        if (!passwordInfo.currentPassword) {
            setErrors({ currentPassword: "Current password is required" });
            return;
        }
        if (!passwordInfo.newPassword) {
            setErrors({ newPassword: "New password is required" });
            return;
        }
        if (passwordInfo.newPassword !== passwordInfo.confirmPassword) {
            setErrors({ confirmPassword: "Passwords do not match" });
            return;
        }

        try {
            setIsSaving(true);
            const res = await axios.put("/password", {
                current_password: passwordInfo.currentPassword,
                password: passwordInfo.newPassword,
                password_confirmation: passwordInfo.confirmPassword,
            });

            triggerSuccessMessage("Password changed successfully!");
            setPasswordInfo({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (error) {
            console.error("Failed to update password:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            } else if (error.response?.data?.message) {
                setErrors({ currentPassword: error.response.data.message });
            }
        } finally {
            setIsSaving(false);
        }
    };

    
    const handleAccountDelete = async () => {
        try {
            setIsDeletingAccount(true);
            await axios.delete("/profile", {
                data: { password: deletePassword },
            });
            window.location.href = "/";
        } catch (error) {
            console.error("Failed to delete account:", error);
            alert("Failed to delete account. Please verify your credentials.");
        } finally {
            setIsDeletingAccount(false);
            setIsDeleteModalOpen(false);
        }
    };

    if (isLoading) {
        return (
            <div className="w-full py-20 flex flex-col items-center justify-center bg-white font-sans text-[#18191C]">
                <Loader2 className="w-8 h-8 text-[#0A65CC] animate-spin mb-3" />
                <p className="text-xs sm:text-sm text-[#767E94]">Loading settings...</p>
            </div>
        );
    }

    return (
        <div className="w-full bg-white font-sans text-[#18191C] space-y-6">
            {}
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#18191C]">
                    Settings
                </h2>
            </div>

            {}
            {showSuccessMsg && (
                <div className="p-4 bg-[#EAF6ED] border border-[#0BA02C]/20 rounded-none text-[#0BA02C] text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fadeIn">
                    <Check className="w-4 h-4" />
                    <span>{successText}</span>
                </div>
            )}

            {}
            <div className="flex items-center gap-2 sm:gap-6 border-b border-[#E4E5E8] overflow-x-auto no-scrollbar pb-1">
                <button
                    onClick={() => {
                        setActiveTab("company");
                        setErrors({});
                    }}
                    className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer rounded-none ${
                        activeTab === "company"
                            ? "border-[#0A65CC] text-[#0A65CC]"
                            : "border-transparent text-[#767E94] hover:text-[#18191C]"
                    }`}
                >
                    <User className="w-4 h-4" />
                    <span>Company Info</span>
                </button>

                <button
                    onClick={() => {
                        setActiveTab("founding");
                        setErrors({});
                    }}
                    className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer rounded-none ${
                        activeTab === "founding"
                            ? "border-[#0A65CC] text-[#0A65CC]"
                            : "border-transparent text-[#767E94] hover:text-[#18191C]"
                    }`}
                >
                    <Users className="w-4 h-4" />
                    <span>Founding Info</span>
                </button>

                <button
                    onClick={() => {
                        setActiveTab("social");
                        setErrors({});
                    }}
                    className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer rounded-none ${
                        activeTab === "social"
                            ? "border-[#0A65CC] text-[#0A65CC]"
                            : "border-transparent text-[#767E94] hover:text-[#18191C]"
                    }`}
                >
                    <Globe className="w-4 h-4" />
                    <span>Social Media Profile</span>
                </button>

                <button
                    onClick={() => {
                        setActiveTab("account");
                        setErrors({});
                    }}
                    className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer rounded-none ${
                        activeTab === "account"
                            ? "border-[#0A65CC] text-[#0A65CC]"
                            : "border-transparent text-[#767E94] hover:text-[#18191C]"
                    }`}
                >
                    <Settings className="w-4 h-4" />
                    <span>Account Setting</span>
                </button>
            </div>

            {}
            {activeTab === "company" && (
                <form onSubmit={handleCompanyInfoSave} className="space-y-6">
                    {}
                    <div>
                        <h3 className="text-sm sm:text-base font-bold text-[#18191C] mb-4">
                            Logo & Banner Image
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            {}
                            <div className="md:col-span-4 space-y-2">
                                <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                    Upload Logo
                                </label>
                                <input
                                    type="file"
                                    ref={logoInputRef}
                                    onChange={handleLogoSelect}
                                    accept="image/png, image/jpeg, image/webp"
                                    className="hidden"
                                />

                                <div className="border border-[#E4E5E8] rounded-none p-3 bg-white space-y-3">
                                    <div className="h-44 bg-[#F8F9FA] flex items-center justify-center overflow-hidden border border-[#E4E5E8]">
                                        {isUploadingLogo ? (
                                            <Loader2 className="w-6 h-6 text-[#0A65CC] animate-spin" />
                                        ) : logoPreview ? (
                                            <img
                                                src={logoPreview}
                                                alt="Company Logo"
                                                className="w-full h-full object-contain p-2"
                                            />
                                        ) : (
                                            <div className="text-center text-[#767E94]">
                                                <CloudUpload className="w-8 h-8 mx-auto mb-1 text-[#0A65CC]" />
                                                <span className="text-xs">No logo uploaded</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-[#767E94]">Max 10 MB</span>
                                        <div className="flex items-center gap-3">
                                            {logoPreview && (
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveLogo}
                                                    className="text-[#767E94] hover:text-[#E05151] font-semibold cursor-pointer"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => logoInputRef.current?.click()}
                                                className="text-[#0A65CC] hover:underline font-semibold cursor-pointer"
                                            >
                                                {logoPreview ? "Replace" : "Upload"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {errors.logo && (
                                    <div className="flex items-center gap-1 text-xs text-[#E05151] mt-1">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        <span>{errors.logo}</span>
                                    </div>
                                )}
                            </div>

                            {}
                            <div className="md:col-span-8 space-y-2">
                                <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                    Banner Image
                                </label>
                                <input
                                    type="file"
                                    ref={bannerInputRef}
                                    onChange={handleBannerSelect}
                                    accept="image/png, image/jpeg, image/webp"
                                    className="hidden"
                                />

                                <div className="border border-[#E4E5E8] rounded-none p-3 bg-white space-y-3">
                                    <div className="h-44 bg-[#F8F9FA] flex items-center justify-center overflow-hidden border border-[#E4E5E8]">
                                        {isUploadingBanner ? (
                                            <Loader2 className="w-6 h-6 text-[#0A65CC] animate-spin" />
                                        ) : bannerPreview ? (
                                            <img
                                                src={bannerPreview}
                                                alt="Company Banner"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="text-center text-[#767E94]">
                                                <CloudUpload className="w-8 h-8 mx-auto mb-1 text-[#0A65CC]" />
                                                <span className="text-xs">No banner uploaded</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-[#767E94]">Max 10 MB</span>
                                        <div className="flex items-center gap-3">
                                            {bannerPreview && (
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveBanner}
                                                    className="text-[#767E94] hover:text-[#E05151] font-semibold cursor-pointer"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => bannerInputRef.current?.click()}
                                                className="text-[#0A65CC] hover:underline font-semibold cursor-pointer"
                                            >
                                                {bannerPreview ? "Replace" : "Upload"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {errors.banner && (
                                    <div className="flex items-center gap-1 text-xs text-[#E05151] mt-1">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        <span>{errors.banner}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {}
                    <div className="space-y-2">
                        <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                            Company name <span className="text-[#E05151]">*</span>
                        </label>
                        <input
                            type="text"
                            value={companyInfo.companyName}
                            onChange={(e) => {
                                setCompanyInfo({ ...companyInfo, companyName: e.target.value });
                                if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: null }));
                            }}
                            placeholder="Enter company name"
                            className={`w-full h-11 px-4 bg-white border rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none transition-all ${
                                errors.companyName
                                    ? "border-[#E05151] focus:border-[#E05151]"
                                    : "border-[#E4E5E8] focus:border-[#0A65CC]"
                            }`}
                        />
                        {errors.companyName && (
                            <div className="flex items-center gap-1 text-xs text-[#E05151] mt-1">
                                <AlertCircle className="w-3.5 h-3.5" />
                                <span>{errors.companyName}</span>
                            </div>
                        )}
                    </div>

                    {}
                    <div className="space-y-2">
                        <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                            About us
                        </label>
                        <textarea
                            rows={6}
                            value={companyInfo.aboutUs}
                            onChange={(e) =>
                                setCompanyInfo({ ...companyInfo, aboutUs: e.target.value })
                            }
                            placeholder="Write down about your company here. Let the candidate know who we are..."
                            className="w-full p-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC] resize-none"
                        />
                    </div>

                    {}
                    <div>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="h-11 px-6 bg-[#0A65CC] hover:bg-[#0851A8] disabled:opacity-70 text-white font-semibold text-xs sm:text-sm rounded-none border-none shadow-xs transition-colors cursor-pointer inline-flex items-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <span>Save Changes</span>
                            )}
                        </button>
                    </div>
                </form>
            )}

            {}
            {activeTab === "founding" && (
                <form onSubmit={handleFoundingInfoSave} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Organization Type
                            </label>
                            <select
                                value={foundingInfo.organizationType}
                                onChange={(e) =>
                                    setFoundingInfo({ ...foundingInfo, organizationType: e.target.value })
                                }
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            >
                                <option value="" disabled hidden>
                                    Select Organization Type
                                </option>
                                <option value="Private Limited">Private Limited</option>
                                <option value="Public Limited">Public Limited</option>
                                <option value="Non Profit">Non Profit / NGO</option>
                                <option value="Partnership">Partnership</option>
                                <option value="Sole Proprietorship">Sole Proprietorship</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Industry Type
                            </label>
                            <select
                                value={foundingInfo.industryType}
                                onChange={(e) =>
                                    setFoundingInfo({ ...foundingInfo, industryType: e.target.value })
                                }
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            >
                                <option value="" disabled hidden>
                                    Select Industry Type
                                </option>
                                <option value="Technology & Software">Technology & Software</option>
                                <option value="Finance & Banking">Finance & Banking</option>
                                <option value="Healthcare & Life Sciences">Healthcare & Life Sciences</option>
                                <option value="E Commerce & Retail">E Commerce & Retail</option>
                                <option value="Design & Creative">Design & Creative</option>
                                <option value="Education & EdTech">Education & EdTech</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Team Size
                            </label>
                            <select
                                value={foundingInfo.teamSize}
                                onChange={(e) =>
                                    setFoundingInfo({ ...foundingInfo, teamSize: e.target.value })
                                }
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            >
                                <option value="" disabled hidden>
                                    Select Team Size
                                </option>
                                <option value="1 to 10">1 to 10 Employees</option>
                                <option value="11 to 50">11 to 50 Employees</option>
                                <option value="51 to 200">51 to 200 Employees</option>
                                <option value="201 to 500">201 to 500 Employees</option>
                                <option value="500+">500+ Employees</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Establishment Date
                            </label>
                            <DatePickerInput
                                value={foundingInfo.establishmentYear}
                                onChange={(e) =>
                                    setFoundingInfo({ ...foundingInfo, establishmentYear: e.target.value })
                                }
                                placeholder="Select establishment date"
                                roundedNone={true}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                            Company Website URL
                        </label>
                        <input
                            type="url"
                            value={foundingInfo.companyWebsite}
                            onChange={(e) =>
                                setFoundingInfo({ ...foundingInfo, companyWebsite: e.target.value })
                            }
                            placeholder="https://example.com"
                            className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                            Company Vision
                        </label>
                        <textarea
                            rows={4}
                            value={foundingInfo.vision}
                            onChange={(e) =>
                                setFoundingInfo({ ...foundingInfo, vision: e.target.value })
                            }
                            placeholder="Write your company vision..."
                            className="w-full p-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC] resize-none"
                        />
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="h-11 px-6 bg-[#0A65CC] hover:bg-[#0851A8] disabled:opacity-70 text-white font-semibold text-xs sm:text-sm rounded-none border-none shadow-xs transition-colors cursor-pointer inline-flex items-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <span>Save Changes</span>
                            )}
                        </button>
                    </div>
                </form>
            )}

            {}
            {activeTab === "social" && (
                <form onSubmit={handleSocialInfoSave} className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Facebook Profile Link
                            </label>
                            <input
                                type="url"
                                value={socialInfo.facebook}
                                onChange={(e) => setSocialInfo({ ...socialInfo, facebook: e.target.value })}
                                placeholder="https://facebook.com/your-page"
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Twitter / X Profile Link
                            </label>
                            <input
                                type="url"
                                value={socialInfo.twitter}
                                onChange={(e) => setSocialInfo({ ...socialInfo, twitter: e.target.value })}
                                placeholder="https://twitter.com/your-handle"
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                LinkedIn Profile Link
                            </label>
                            <input
                                type="url"
                                value={socialInfo.linkedin}
                                onChange={(e) => setSocialInfo({ ...socialInfo, linkedin: e.target.value })}
                                placeholder="https://linkedin.com/company/your-company"
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Instagram Profile Link
                            </label>
                            <input
                                type="url"
                                value={socialInfo.instagram}
                                onChange={(e) => setSocialInfo({ ...socialInfo, instagram: e.target.value })}
                                placeholder="https://instagram.com/your-handle"
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                YouTube Profile Link
                            </label>
                            <input
                                type="url"
                                value={socialInfo.youtube}
                                onChange={(e) => setSocialInfo({ ...socialInfo, youtube: e.target.value })}
                                placeholder="https://youtube.com/c/your-channel"
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="h-11 px-6 bg-[#0A65CC] hover:bg-[#0851A8] disabled:opacity-70 text-white font-semibold text-xs sm:text-sm rounded-none border-none shadow-xs transition-colors cursor-pointer inline-flex items-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <span>Save Changes</span>
                            )}
                        </button>
                    </div>
                </form>
            )}

            {}
            {activeTab === "account" && (
                <div className="space-y-8 font-sans">
                    {}
                    <form onSubmit={handleContactSave} className="space-y-5">
                        <h3 className="text-base sm:text-lg font-bold text-[#18191C]">
                            Contact Information
                        </h3>

                        {}
                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Map Location / Address
                            </label>
                            <input
                                type="text"
                                value={accountInfo.mapLocation}
                                onChange={(e) =>
                                    setAccountInfo({ ...accountInfo, mapLocation: e.target.value })
                                }
                                placeholder="Enter office location or address"
                                className="w-full h-11 px-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] focus:outline-none focus:border-[#0A65CC]"
                            />
                        </div>

                        {}
                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Phone
                            </label>
                            <div className="flex items-center w-full h-11 border border-[#E4E5E8] rounded-none bg-white focus-within:border-[#0A65CC]">
                                <div className="flex items-center gap-2 px-3 border-r border-[#E4E5E8] h-full bg-[#F8F9FA] shrink-0 text-xs sm:text-sm font-medium text-[#18191C]">
                                    <span>{accountInfo.countryCode}</span>
                                    <ChevronDown className="w-3.5 h-3.5 text-[#767E94]" />
                                </div>
                                <input
                                    type="tel"
                                    value={accountInfo.phone}
                                    onChange={(e) =>
                                        setAccountInfo({ ...accountInfo, phone: e.target.value })
                                    }
                                    placeholder="Phone number.."
                                    className="w-full h-full px-4 text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none bg-transparent"
                                />
                            </div>
                        </div>

                        {}
                        <div className="space-y-1.5">
                            <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                Email
                            </label>
                            <div className="relative flex items-center">
                                <Mail className="w-4 h-4 text-[#0A65CC] absolute left-3.5 pointer-events-none" />
                                <input
                                    type="email"
                                    value={accountInfo.email}
                                    onChange={(e) =>
                                        setAccountInfo({ ...accountInfo, email: e.target.value })
                                    }
                                    placeholder="Email address"
                                    className="w-full h-11 pl-10 pr-4 bg-white border border-[#E4E5E8] rounded-none text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none focus:border-[#0A65CC]"
                                />
                            </div>
                        </div>

                        {}
                        <div>
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="h-11 px-7 bg-[#0A65CC] hover:bg-[#0851A8] disabled:opacity-70 text-white font-semibold text-xs sm:text-sm rounded-none border-none shadow-xs transition-colors cursor-pointer inline-flex items-center gap-2"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Saving...</span>
                                    </>
                                ) : (
                                    <span>Save Changes</span>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="border-t border-[#E4E5E8]" />

                    {}
                    <form onSubmit={handlePasswordUpdate} className="space-y-5">
                        <h3 className="text-base sm:text-lg font-bold text-[#18191C]">
                            Change Password
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {}
                            <div className="space-y-1.5">
                                <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                    Current Password
                                </label>
                                <div className="relative flex items-center">
                                    <input
                                        type={showCurrentPassword ? "text" : "password"}
                                        value={passwordInfo.currentPassword}
                                        onChange={(e) => {
                                            setPasswordInfo({
                                                ...passwordInfo,
                                                currentPassword: e.target.value,
                                            });
                                            if (errors.currentPassword) setErrors((p) => ({ ...p, currentPassword: null }));
                                        }}
                                        placeholder="Current password"
                                        className={`w-full h-11 pl-4 pr-10 bg-white border rounded-none text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                            errors.currentPassword
                                                ? "border-[#E05151]"
                                                : "border-[#E4E5E8] focus:border-[#0A65CC]"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        className="absolute right-3 text-[#767E94] hover:text-[#18191C] cursor-pointer"
                                    >
                                        {showCurrentPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.currentPassword && (
                                    <div className="flex items-center gap-1 text-xs text-[#E05151] mt-1">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        <span>{errors.currentPassword}</span>
                                    </div>
                                )}
                            </div>

                            {}
                            <div className="space-y-1.5">
                                <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                    New Password
                                </label>
                                <div className="relative flex items-center">
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        value={passwordInfo.newPassword}
                                        onChange={(e) => {
                                            setPasswordInfo({
                                                ...passwordInfo,
                                                newPassword: e.target.value,
                                            });
                                            if (errors.newPassword) setErrors((p) => ({ ...p, newPassword: null }));
                                        }}
                                        placeholder="New password"
                                        className={`w-full h-11 pl-4 pr-10 bg-white border rounded-none text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                            errors.newPassword
                                                ? "border-[#E05151]"
                                                : "border-[#E4E5E8] focus:border-[#0A65CC]"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-3 text-[#767E94] hover:text-[#18191C] cursor-pointer"
                                    >
                                        {showNewPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.newPassword && (
                                    <div className="flex items-center gap-1 text-xs text-[#E05151] mt-1">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        <span>{errors.newPassword}</span>
                                    </div>
                                )}
                            </div>

                            {}
                            <div className="space-y-1.5">
                                <label className="text-xs sm:text-sm font-semibold text-[#18191C]">
                                    Confirm Password
                                </label>
                                <div className="relative flex items-center">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={passwordInfo.confirmPassword}
                                        onChange={(e) => {
                                            setPasswordInfo({
                                                ...passwordInfo,
                                                confirmPassword: e.target.value,
                                            });
                                            if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: null }));
                                        }}
                                        placeholder="Confirm new password"
                                        className={`w-full h-11 pl-4 pr-10 bg-white border rounded-none text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                            errors.confirmPassword
                                                ? "border-[#E05151]"
                                                : "border-[#E4E5E8] focus:border-[#0A65CC]"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 text-[#767E94] hover:text-[#18191C] cursor-pointer"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.confirmPassword && (
                                    <div className="flex items-center gap-1 text-xs text-[#E05151] mt-1">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        <span>{errors.confirmPassword}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {}
                        <div>
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="h-11 px-7 bg-[#0A65CC] hover:bg-[#0851A8] disabled:opacity-70 text-white font-semibold text-xs sm:text-sm rounded-none border-none shadow-xs transition-colors cursor-pointer inline-flex items-center gap-2"
                            >
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Changing Password...</span>
                                    </>
                                ) : (
                                    <span>Change Password</span>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="border-t border-[#E4E5E8]" />

                    {}
                    <div className="space-y-4">
                        <h3 className="text-base sm:text-lg font-bold text-[#18191C]">
                            Delete Your Company
                        </h3>

                        <p className="text-xs sm:text-sm text-[#5E6670] leading-relaxed max-w-2xl">
                            If you delete your account, all posted jobs, applicant records, and company profile data will be permanently removed.
                        </p>

                        <div>
                            <button
                                type="button"
                                onClick={() => setIsDeleteModalOpen(true)}
                                className="inline-flex items-center gap-2 text-[#E05151] hover:text-[#C93B3B] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                            >
                                <XCircle className="w-4 h-4 text-[#E05151]" />
                                <span>Close Account</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleAccountDelete}
                isDeleting={isDeletingAccount}
                title="Close Company Account"
                message="Are you sure you want to close your company account? All posted jobs, applicant records, and company profile data will be permanently removed. This action cannot be undone."
            />
        </div>
    );
}
