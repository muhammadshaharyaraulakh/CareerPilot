import React, { useState } from "react";
import { ArrowRight, Link as LinkIcon, Check, Loader2, AlertCircle } from "lucide-react";
import DatePickerInput from "@/Components/CompanyProfile/DatePickerInput";
import axios from "axios";

export default function FoundingInfoTab({ formData, updateFormData, onNext, onPrev, setServerPercentages }) {
    const [showSuccessMsg, setShowSuccessMsg] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        updateFormData({ [name]: value });
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.organizationType || !formData.organizationType.trim()) {
            newErrors.organizationType = "Organization Type is required.";
        }

        if (!formData.industryType || !formData.industryType.trim()) {
            newErrors.industryType = "Industry Type is required.";
        }

        if (!formData.teamSize || !formData.teamSize.trim()) {
            newErrors.teamSize = "Team Size is required.";
        }

        if (!formData.establishmentYear || !formData.establishmentYear.trim()) {
            newErrors.establishmentYear = "Year of Establishment is required.";
        }

        if (!formData.website || !formData.website.trim()) {
            newErrors.website = "Company website is required.";
        } else {
            const urlPattern = /^(https?:\/\/)?([\w.-]+)+[\w\-_~:/?#[\]@!$&'()*+,;=.]+$/i;
            if (!urlPattern.test(formData.website.trim())) {
                newErrors.website = "Please enter a valid website URL (e.g. https://example.com)";
            }
        }

        if (!formData.vision || !formData.vision.trim()) {
            newErrors.vision = "Company Vision is required.";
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
                organizationType: formData.organizationType,
                industryType: formData.industryType,
                teamSize: formData.teamSize,
                establishmentYear: formData.establishmentYear,
                website: formData.website,
                vision: formData.vision,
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
            console.error("Failed to save Founding Info:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-6 sm:space-y-8">
            {showSuccessMsg && (
                <div className="p-4 bg-[#EAF6ED] border border-[#0BA02C]/20 rounded-md text-[#0BA02C] text-xs sm:text-sm font-medium flex items-center gap-2 animate-fadeIn">
                    <Check className="w-4 h-4" />
                    <span>Founding Info saved! Moving to next step</span>
                </div>
            )}

            {}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {}
                <div className="flex flex-col gap-2">
                    <label htmlFor="organizationType" className="text-xs sm:text-sm font-medium text-[#18191C]">
                        Organization Type <span className="text-[#E05151]">*</span>
                    </label>
                    <div className="relative">
                        <select
                            id="organizationType"
                            name="organizationType"
                            value={formData.organizationType || ""}
                            onChange={handleChange}
                            className={`w-full h-12 px-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] focus:outline-none transition-all appearance-none cursor-pointer pr-10 ${
                                errors.organizationType
                                    ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                    : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                            }`}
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
                        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#9199A3]">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    {errors.organizationType && (
                        <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.organizationType}</span>
                        </div>
                    )}
                </div>

                {}
                <div className="flex flex-col gap-2">
                    <label htmlFor="industryType" className="text-xs sm:text-sm font-medium text-[#18191C]">
                        Industry Types <span className="text-[#E05151]">*</span>
                    </label>
                    <div className="relative">
                        <select
                            id="industryType"
                            name="industryType"
                            value={formData.industryType || ""}
                            onChange={handleChange}
                            className={`w-full h-12 px-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] focus:outline-none transition-all appearance-none cursor-pointer pr-10 ${
                                errors.industryType
                                    ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                    : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                            }`}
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
                        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#9199A3]">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    {errors.industryType && (
                        <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.industryType}</span>
                        </div>
                    )}
                </div>

                {}
                <div className="flex flex-col gap-2">
                    <label htmlFor="teamSize" className="text-xs sm:text-sm font-medium text-[#18191C]">
                        Team Size <span className="text-[#E05151]">*</span>
                    </label>
                    <div className="relative">
                        <select
                            id="teamSize"
                            name="teamSize"
                            value={formData.teamSize || ""}
                            onChange={handleChange}
                            className={`w-full h-12 px-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] focus:outline-none transition-all appearance-none cursor-pointer pr-10 ${
                                errors.teamSize
                                    ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                    : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                            }`}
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
                        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#9199A3]">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    {errors.teamSize && (
                        <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.teamSize}</span>
                        </div>
                    )}
                </div>
            </div>

            {}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {}
                <div className="flex flex-col gap-2">
                    <label htmlFor="establishmentYear" className="text-xs sm:text-sm font-medium text-[#18191C]">
                        Year of Establishment <span className="text-[#E05151]">*</span>
                    </label>
                    <DatePickerInput
                        id="establishmentYear"
                        name="establishmentYear"
                        value={formData.establishmentYear || ""}
                        onChange={handleChange}
                        hasError={!!errors.establishmentYear}
                    />
                    {errors.establishmentYear && (
                        <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.establishmentYear}</span>
                        </div>
                    )}
                </div>

                {}
                <div className="flex flex-col gap-2">
                    <label htmlFor="website" className="text-xs sm:text-sm font-medium text-[#18191C]">
                        Company Website <span className="text-[#E05151]">*</span>
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#0A65CC]">
                            <LinkIcon className="w-4 h-4" />
                        </div>
                        <input
                            id="website"
                            type="text"
                            name="website"
                            value={formData.website || ""}
                            onChange={handleChange}
                            placeholder="Website URL (e.g. https://example.com)"
                            className={`w-full h-12 pl-10 pr-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                errors.website
                                    ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                    : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                            }`}
                        />
                    </div>
                    {errors.website && (
                        <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.website}</span>
                        </div>
                    )}
                </div>
            </div>

            {}
            <div className="flex flex-col gap-2">
                <label htmlFor="vision" className="text-xs sm:text-sm font-medium text-[#18191C]">
                    Company Vision <span className="text-[#E05151]">*</span>
                </label>

                <textarea
                    id="vision"
                    name="vision"
                    rows="6"
                    value={formData.vision || ""}
                    onChange={handleChange}
                    placeholder="Tell us about your company vision"
                    className={`w-full p-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all resize-none ${
                        errors.vision
                            ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                            : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                    }`}
                ></textarea>
                {errors.vision && (
                    <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.vision}</span>
                    </div>
                )}
            </div>

            {}
            <div className="flex items-center gap-3 pt-2">
                <button
                    type="button"
                    onClick={onPrev}
                    className="h-12 px-7 bg-[#E4E5E8]/60 hover:bg-[#E4E5E8] text-[#18191C] font-semibold text-xs sm:text-sm rounded-md transition-all inline-flex items-center justify-center cursor-pointer"
                >
                    Previous
                </button>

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
