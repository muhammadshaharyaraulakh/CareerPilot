import React, { useState, useRef } from "react";
import { CloudUpload, ArrowRight, X, Check, Loader2, AlertCircle } from "lucide-react";
import axios from "axios";

export default function CompanyInfoTab({ formData, updateFormData, onNext, setServerPercentages }) {
    const logoInputRef = useRef(null);
    const bannerInputRef = useRef(null);

    const [logoPreview, setLogoPreview] = useState(formData?.logoPreview || null);
    const [bannerPreview, setBannerPreview] = useState(formData?.bannerPreview || null);
    const [isDragOverLogo, setIsDragOverLogo] = useState(false);
    const [isDragOverBanner, setIsDragOverBanner] = useState(false);
    const [showSuccessMsg, setShowSuccessMsg] = useState(false);
    const [isUploadingLogo, setIsUploadingLogo] = useState(false);
    const [isUploadingBanner, setIsUploadingBanner] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    
    const [errors, setErrors] = useState({});

    
    const handleLogoFile = async (file) => {
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            setErrors((prev) => ({ ...prev, logo: "Logo photo size must be less than 10 MB" }));
            return;
        }

        
        setErrors((prev) => ({ ...prev, logo: null }));

        const localUrl = URL.createObjectURL(file);
        setLogoPreview(localUrl);
        updateFormData({ logoFile: file, logoPreview: localUrl });

        try {
            setIsUploadingLogo(true);
            const data = new FormData();
            data.append("logo", file);

            const res = await axios.post("/company/profile/images", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (res.data?.success) {
                const updatedLogo = res.data.data.company.logo;
                setLogoPreview(updatedLogo);
                updateFormData({ logoFile: null, logoPreview: updatedLogo });
                if (res.data.data.percentages && setServerPercentages) {
                    setServerPercentages(res.data.data.percentages);
                }
            }
        } catch (error) {
            console.error("Failed to upload logo:", error);
            const msg = error.response?.data?.errors?.logo?.[0] || error.response?.data?.message || "Failed to upload logo image";
            setErrors((prev) => ({ ...prev, logo: msg }));
        } finally {
            setIsUploadingLogo(false);
        }
    };

    
    const handleBannerFile = async (file) => {
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            setErrors((prev) => ({ ...prev, banner: "Banner image size must be less than 10 MB" }));
            return;
        }

        
        setErrors((prev) => ({ ...prev, banner: null }));

        const localUrl = URL.createObjectURL(file);
        setBannerPreview(localUrl);
        updateFormData({ bannerFile: file, bannerPreview: localUrl });

        try {
            setIsUploadingBanner(true);
            const data = new FormData();
            data.append("banner", file);

            const res = await axios.post("/company/profile/images", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (res.data?.success) {
                const updatedBanner = res.data.data.company.banner;
                setBannerPreview(updatedBanner);
                updateFormData({ bannerFile: null, bannerPreview: updatedBanner });
                if (res.data.data.percentages && setServerPercentages) {
                    setServerPercentages(res.data.data.percentages);
                }
            }
        } catch (error) {
            console.error("Failed to upload banner:", error);
            const msg = error.response?.data?.errors?.banner?.[0] || error.response?.data?.message || "Failed to upload banner image";
            setErrors((prev) => ({ ...prev, banner: msg }));
        } finally {
            setIsUploadingBanner(false);
        }
    };

    
    const handleRemoveLogo = async () => {
        setLogoPreview(null);
        updateFormData({ logoFile: null, logoPreview: null });
        try {
            const res = await axios.post("/company/profile/images", { delete_type: "logo" });
            if (res.data?.success && res.data.data.percentages && setServerPercentages) {
                setServerPercentages(res.data.data.percentages);
            }
        } catch (error) {
            console.error("Failed to remove logo:", error);
        }
    };

    
    const handleRemoveBanner = async () => {
        setBannerPreview(null);
        updateFormData({ bannerFile: null, bannerPreview: null });
        try {
            const res = await axios.post("/company/profile/images", { delete_type: "banner" });
            if (res.data?.success && res.data.data.percentages && setServerPercentages) {
                setServerPercentages(res.data.data.percentages);
            }
        } catch (error) {
            console.error("Failed to remove banner:", error);
        }
    };

    
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        updateFormData({ [name]: value });
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    
    const validateForm = () => {
        const newErrors = {};

        if (!logoPreview && !formData.logoFile) {
            newErrors.logo = "Company logo is required. Please upload a logo.";
        }

        if (!bannerPreview && !formData.bannerFile) {
            newErrors.banner = "Company banner is required. Please upload a banner image.";
        }

        if (!formData.companyName || !formData.companyName.trim()) {
            newErrors.companyName = "Company name is required.";
        }

        if (!formData.aboutUs || !formData.aboutUs.trim()) {
            newErrors.aboutUs = "About Us description is required.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        
        if (!validateForm()) {
            return; 
        }

        try {
            setIsSubmitting(true);
            const res = await axios.post("/company/profile/update", {
                companyName: formData.companyName,
                aboutUs: formData.aboutUs,
            });

            if (res.data?.success) {
                if (res.data.data.percentages && setServerPercentages) {
                    setServerPercentages(res.data.data.percentages);
                }
                setShowSuccessMsg(true);
                setTimeout(() => {
                    setShowSuccessMsg(false);
                    if (onNext) onNext();
                }, 400);
            }
        } catch (error) {
            console.error("Failed to save Company Info:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-6 sm:space-y-8">
            {}
            {showSuccessMsg && (
                <div className="p-4 bg-[#EAF6ED] border border-[#0BA02C]/20 rounded-md text-[#0BA02C] text-xs sm:text-sm font-medium flex items-center justify-between animate-fadeIn">
                    <div className="flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        <span>Company Info saved successfully! Moving to next step</span>
                    </div>
                </div>
            )}

            {}
            <div>
                <h3 className="text-base sm:text-lg font-semibold text-[#18191C] mb-4">
                    Logo & Banner Image <span className="text-[#E05151]">*</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
                    {}
                    <div className="md:col-span-4 flex flex-col gap-2">
                        <span className="text-xs sm:text-sm font-medium text-[#18191C]">
                            Upload Logo <span className="text-[#E05151]">*</span>
                        </span>

                        <input
                            type="file"
                            ref={logoInputRef}
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                            onChange={(e) => handleLogoFile(e.target.files[0])}
                        />

                        {logoPreview ? (
                            <div className="relative border border-[#E4E5E8] rounded-md p-4 bg-white flex flex-col items-center justify-center min-h-[200px] group">
                                {isUploadingLogo ? (
                                    <Loader2 className="w-6 h-6 text-[#0A65CC] animate-spin" />
                                ) : (
                                    <img
                                        src={logoPreview}
                                        alt="Logo preview"
                                        className="max-h-[140px] w-auto object-contain rounded"
                                    />
                                )}
                                <button
                                    type="button"
                                    onClick={handleRemoveLogo}
                                    className="absolute top-2 right-2 p-1.5 bg-[#EDF2F7] hover:bg-[#E2E8F0] text-[#475156] rounded-full transition-colors"
                                    title="Remove Logo"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div
                                onClick={() => logoInputRef.current?.click()}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setIsDragOverLogo(true);
                                }}
                                onDragLeave={() => setIsDragOverLogo(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setIsDragOverLogo(false);
                                    if (e.dataTransfer.files?.[0]) handleLogoFile(e.dataTransfer.files[0]);
                                }}
                                className={`border-2 border-dashed rounded-md p-6 sm:p-8 bg-[#F1F2F4]/40 hover:bg-[#F1F2F4]/70 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[200px] ${
                                    errors.logo
                                        ? "border-[#E05151] bg-[#E05151]/5"
                                        : isDragOverLogo
                                        ? "border-[#0A65CC] bg-[#0A65CC]/5"
                                        : "border-[#CCCCCC]"
                                }`}
                            >
                                <div className="w-14 h-14 rounded-full bg-[#E8F1FF] text-[#0A65CC] flex items-center justify-center mb-3 transition-transform hover:scale-105">
                                    <CloudUpload className="w-8 h-8" />
                                </div>
                                <p className="text-xs sm:text-sm text-[#18191C] font-normal mb-1">
                                    <span className="font-semibold text-[#18191C]">Browse photo</span> or drop here
                                </p>
                                <p className="text-[11px] sm:text-xs text-[#767E94] max-w-[200px] leading-relaxed">
                                    A photo larger than 400 pixels work best. Max photo size 5 MB.
                                </p>
                            </div>
                        )}

                        {}
                        {errors.logo && (
                            <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-1">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.logo}</span>
                            </div>
                        )}
                    </div>

                    {}
                    <div className="md:col-span-8 flex flex-col gap-2">
                        <span className="text-xs sm:text-sm font-medium text-[#18191C]">
                            Banner Image <span className="text-[#E05151]">*</span>
                        </span>

                        <input
                            type="file"
                            ref={bannerInputRef}
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                            onChange={(e) => handleBannerFile(e.target.files[0])}
                        />

                        {bannerPreview ? (
                            <div className="relative border border-[#E4E5E8] rounded-md p-4 bg-white flex flex-col items-center justify-center min-h-[200px] group">
                                {isUploadingBanner ? (
                                    <Loader2 className="w-6 h-6 text-[#0A65CC] animate-spin" />
                                ) : (
                                    <img
                                        src={bannerPreview}
                                        alt="Banner preview"
                                        className="max-h-[160px] w-full object-cover rounded"
                                    />
                                )}
                                <button
                                    type="button"
                                    onClick={handleRemoveBanner}
                                    className="absolute top-2 right-2 p-1.5 bg-[#EDF2F7] hover:bg-[#E2E8F0] text-[#475156] rounded-full transition-colors"
                                    title="Remove Banner"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div
                                onClick={() => bannerInputRef.current?.click()}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setIsDragOverBanner(true);
                                }}
                                onDragLeave={() => setIsDragOverBanner(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setIsDragOverBanner(false);
                                    if (e.dataTransfer.files?.[0]) handleBannerFile(e.dataTransfer.files[0]);
                                }}
                                className={`border-2 border-dashed rounded-md p-6 sm:p-8 bg-[#F1F2F4]/40 hover:bg-[#F1F2F4]/70 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[200px] ${
                                    errors.banner
                                        ? "border-[#E05151] bg-[#E05151]/5"
                                        : isDragOverBanner
                                        ? "border-[#0A65CC] bg-[#0A65CC]/5"
                                        : "border-[#CCCCCC]"
                                }`}
                            >
                                <div className="w-14 h-14 rounded-full bg-[#E8F1FF] text-[#0A65CC] flex items-center justify-center mb-3 transition-transform hover:scale-105">
                                    <CloudUpload className="w-8 h-8" />
                                </div>
                                <p className="text-xs sm:text-sm text-[#18191C] font-normal mb-1">
                                    <span className="font-semibold text-[#18191C]">Browse photo</span> or drop here
                                </p>
                                <p className="text-[11px] sm:text-xs text-[#767E94] max-w-[360px] leading-relaxed">
                                    Banner images optical dimension 1520x400. Supported format JPEG, PNG. Max photo size 5 MB.
                                </p>
                            </div>
                        )}

                        {}
                        {errors.banner && (
                            <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-1">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.banner}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {}
            <div className="flex flex-col gap-2">
                <label htmlFor="companyName" className="text-xs sm:text-sm font-medium text-[#18191C]">
                    Company name <span className="text-[#E05151]">*</span>
                </label>
                <input
                    id="companyName"
                    type="text"
                    name="companyName"
                    value={formData.companyName || ""}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                    className={`w-full h-12 px-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                        errors.companyName
                            ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                            : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                    }`}
                />
                {errors.companyName && (
                    <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.companyName}</span>
                    </div>
                )}
            </div>

            {}
            <div className="flex flex-col gap-2">
                <label htmlFor="aboutUs" className="text-xs sm:text-sm font-medium text-[#18191C]">
                    About Us <span className="text-[#E05151]">*</span>
                </label>

                <textarea
                    id="aboutUs"
                    name="aboutUs"
                    rows="6"
                    value={formData.aboutUs || ""}
                    onChange={handleInputChange}
                    placeholder="Write down about your company here. Let the candidate know who we are"
                    className={`w-full p-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all resize-none ${
                        errors.aboutUs
                            ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                            : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                    }`}
                ></textarea>
                {errors.aboutUs && (
                    <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.aboutUs}</span>
                    </div>
                )}
            </div>

            {}
            <div className="pt-2">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-12 px-7 bg-[#0A65CC] hover:bg-[#0852A8] disabled:opacity-70 text-white font-semibold text-xs sm:text-sm rounded-md transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-sm active:scale-[0.98]"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Saving...</span>
                        </>
                    ) : (
                        <>
                            <span>Save & Next</span>
                            <ArrowRight className="w-4 h-4" />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
