import React from 'react';
import { Link } from '@inertiajs/react';

export default function TopHeader({ activeLink = 'Home' }) {
    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Find Job', href: '/find-job' },
        { name: 'Employers', href: '/find-employers' },
        { name: 'Candidates', href: '/candidate-dashboard' },
        { name: 'Pricing Plans', href: '/coming-soon' },
        { name: 'Customer Supports', href: '/contact' },
    ];

    return (
        <div className="hidden min-[576px]:block w-full bg-[#F1F2F4] border-b border-gray-200/80 text-xs sm:text-sm text-[#5E6670] px-4 sm:px-6 lg:px-8 transition-colors duration-150">
            <div className="max-w-[1320px] mx-auto">
                <div className="flex items-center justify-between h-[44px]">
                    <nav className="flex items-center gap-3 sm:gap-6 md:gap-8 overflow-x-auto w-full no-scrollbar h-full justify-start">
                        {navItems.map((item) => {
                            const isActive = activeLink.toLowerCase() === item.name.toLowerCase();
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center h-full relative transition-colors duration-200 shrink-0 ${
                                        isActive
                                            ? "text-[#0A65CC] font-medium after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-[#0A65CC]"
                                            : "hover:text-[#0A65CC] hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-[3px] hover:after:bg-[#0A65CC]"
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </div>
    );
}
