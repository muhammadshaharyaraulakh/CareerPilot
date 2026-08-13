import React, { useState } from "react";
import { ArrowRight, MapPin, PhoneCall, Mail, Loader2, AlertCircle } from "lucide-react";
import axios from "axios";

export default function ContactTab({ formData, updateFormData, onPrev, onComplete, setServerPercentages }) {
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

        if (!formData.address || !formData.address.trim()) {
            newErrors.address = "Map location or office address is required.";
        }

        if (!formData.phone || !formData.phone.trim()) {
            newErrors.phone = "Phone number is required.";
        }

        if (!formData.email || !formData.email.trim()) {
            newErrors.email = "Email address is required.";
        } else {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(formData.email.trim())) {
                newErrors.email = "Please enter a valid email address.";
            }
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
                address: formData.address,
                phone: formData.phone,
                email: formData.email,
            });

            if (res.data?.success) {
                if (res.data.data.percentages && setServerPercentages) {
                    setServerPercentages(res.data.data.percentages);
                }
                if (onComplete) {
                    onComplete();
                }
            }
        } catch (error) {
            console.error("Failed to save Contact Info:", error);
            if (error.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full space-y-6 sm:space-y-8">
            <div className="space-y-6">
                <h3 className="text-base sm:text-lg font-semibold text-[#18191C]">
                    Contact Information <span className="text-[#E05151]">*</span>
                </h3>

                {}
                <div className="flex flex-col gap-2">
                    <label htmlFor="address" className="text-xs sm:text-sm font-medium text-[#18191C]">
                        Map Location or Office Address <span className="text-[#E05151]">*</span>
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#0A65CC]">
                            <MapPin className="w-4 h-4" />
                        </div>
                        <input
                            id="address"
                            type="text"
                            name="address"
                            value={formData.address || ""}
                            onChange={handleChange}
                            placeholder="Enter office address or location"
                            className={`w-full h-12 pl-10 pr-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                errors.address
                                    ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                    : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                            }`}
                        />
                    </div>
                    {errors.address && (
                        <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.address}</span>
                        </div>
                    )}
                </div>

                {}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    {}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="text-xs sm:text-sm font-medium text-[#18191C]">
                            Phone Number <span className="text-[#E05151]">*</span>
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#0A65CC]">
                                <PhoneCall className="w-4 h-4" />
                            </div>
                            <input
                                id="phone"
                                type="tel"
                                name="phone"
                                value={formData.phone || ""}
                                onChange={handleChange}
                                placeholder="Phone number"
                                className={`w-full h-12 pl-10 pr-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                    errors.phone
                                        ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                        : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                                }`}
                            />
                        </div>
                        {errors.phone && (
                            <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.phone}</span>
                            </div>
                        )}
                    </div>

                    {}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs sm:text-sm font-medium text-[#18191C]">
                            Email Address <span className="text-[#E05151]">*</span>
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#0A65CC]">
                                <Mail className="w-4 h-4" />
                            </div>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email || ""}
                                onChange={handleChange}
                                placeholder="Email address"
                                className={`w-full h-12 pl-10 pr-4 bg-white border rounded-md text-xs sm:text-sm text-[#18191C] placeholder-[#9199A3] focus:outline-none transition-all ${
                                    errors.email
                                        ? "border-[#E05151] focus:border-[#E05151] focus:ring-1 focus:ring-[#E05151]"
                                        : "border-[#E4E5E8] focus:border-[#0A65CC] focus:ring-1 focus:ring-[#0A65CC]"
                                }`}
                            />
                        </div>
                        {errors.email && (
                            <div className="flex items-center gap-1.5 text-xs text-[#E05151] font-medium mt-0.5">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.email}</span>
                            </div>
                        )}
                    </div>
                </div>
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
                            <span>Finish & Save</span>
                            <ArrowRight className="w-4 h-4" />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
