export const MOCK_CATEGORIES = [
    { id: 1, name: "Graphics & Design", openJobs: "29,747", icon: "Paintbrush" },
    { id: 2, name: "Code & Programming", openJobs: "50,364", icon: "Code" },
    { id: 3, name: "Digital Marketing", openJobs: "21,041", icon: "Megaphone" },
    { id: 4, name: "Video & Animation", openJobs: "1,537", icon: "Video" },
    { id: 5, name: "Music & Audio", openJobs: "2,049", icon: "Music" },
    { id: 6, name: "Account & Finance", openJobs: "16,842", icon: "Briefcase" },
    { id: 7, name: "Health & Care", openJobs: "28,200", icon: "HeartPulse" },
    { id: 8, name: "Data & Science", openJobs: "14,200", icon: "Database" },
];

export const MOCK_JOBS = [
    {
        id: 1,
        title: "Technical Support Specialist",
        type: "PART TIME",
        typeColor: "bg-[#EAF6ED] text-[#0BA02C]",
        salary: "$20,000 to $25,000",
        salaryPeriod: "USD / Yearly",
        company: "Google Inc.",
        companyId: 101,
        location: "Dhaka, Bangladesh",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=google",
        category: "Code & Programming",
        experience: "2-3 Years",
        education: "Bachelor Degree",
        postedDate: "12 Aug, 2026",
        expirationDate: "12 Sep, 2026",
        description: "We are searching for a patient, articulate, and technically proficient Technical Support Specialist to join our global engineering team. You will be responsible for assisting developers, diagnosing issues, and ensuring maximum satisfaction across our cloud services.",
        responsibilities: [
            "Provide first-line technical support via live chat, tickets, and video calls.",
            "Diagnose API integration bottlenecks and frontend rendering issues.",
            "Maintain technical documentation and user guides for SDK tools.",
            "Collaborate closely with product managers to escalate system bugs."
        ],
        requirements: [
            "Strong familiarity with JavaScript, React, and RESTful APIs.",
            "Minimum 2 years experience in a technical support or customer engineer role.",
            "Excellent written and spoken English communication skills.",
            "Ability to work independently across dynamic time zones."
        ]
    },
    {
        id: 2,
        title: "Senior UX Designer",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$75,000 to $110,000",
        salaryPeriod: "USD / Yearly",
        company: "Apple Inc.",
        companyId: 102,
        location: "California, USA",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=apple",
        category: "Graphics & Design",
        experience: "5+ Years",
        education: "Master Degree",
        postedDate: "10 Aug, 2026",
        expirationDate: "10 Sep, 2026",
        description: "Apple is looking for an extraordinary Senior UX Designer to shape next-generation digital interfaces. You will create elegant, intuitive user journeys that delight millions of global users every day.",
        responsibilities: [
            "Lead end-to-end UX architecture for desktop and web applications.",
            "Conduct usability testing, interviews, and heuristic evaluations.",
            "Deliver high-fidelity interactive prototypes in Figma.",
            "Establish scalable design systems with frontend engineers."
        ],
        requirements: [
            "5+ years of UX/UI design experience in high-growth product companies.",
            "Deep mastery of Figma, design systems, and micro-interactions.",
            "Strong portfolio demonstrating user-centric problem solving.",
            "Bachelor or Master degree in HCI, Interaction Design, or related field."
        ]
    },
    {
        id: 3,
        title: "Marketing Officer",
        type: "INTERNSHIP",
        typeColor: "bg-[#FFF6E6] text-[#E05151]",
        salary: "$15,000 to $20,000",
        salaryPeriod: "USD / Yearly",
        company: "Microsoft",
        companyId: 103,
        location: "Redmond, Washington",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=microsoft",
        category: "Digital Marketing",
        experience: "Fresh Graduate",
        education: "Bachelor Degree",
        postedDate: "08 Aug, 2026",
        expirationDate: "08 Sep, 2026",
        description: "Join Microsoft's Global Marketing team as a Marketing Officer Intern. Gain hands-on experience crafting social campaigns, analyzing performance analytics, and executing digital launch strategies.",
        responsibilities: [
            "Assist in planning and publishing multi-channel digital campaigns.",
            "Analyze SEO performance and organic engagement benchmarks.",
            "Draft creative copy for newsletters, blogs, and social platforms."
        ],
        requirements: [
            "Recent graduate or final year student in Marketing/Communications.",
            "Strong passion for technology and digital growth strategies.",
            "Familiarity with Google Analytics and social media management tools."
        ]
    },
    {
        id: 4,
        title: "Junior Graphic Designer",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$35,000 to $48,000",
        salaryPeriod: "USD / Yearly",
        company: "Figma Inc.",
        companyId: 104,
        location: "Remote / London",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=figma",
        category: "Graphics & Design",
        experience: "1-2 Years",
        education: "Bachelor Degree",
        postedDate: "05 Aug, 2026",
        expirationDate: "05 Sep, 2026",
        description: "Figma is seeking a creative Junior Graphic Designer to produce striking visual content for our marketing initiatives, social channels, and product announcements.",
        responsibilities: [
            "Create illustrations, social graphics, and marketing collaterals.",
            "Maintain visual identity standards across brand touchpoints.",
            "Collaborate with motion designers and copywriters."
        ],
        requirements: [
            "Proficiency in Adobe Creative Cloud and Figma.",
            "Solid sense of typography, color harmony, and layout design."
        ]
    },
    {
        id: 5,
        title: "Lead Frontend Engineer (React & Tailwind)",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$120,000 to $150,000",
        salaryPeriod: "USD / Yearly",
        company: "Netflix",
        companyId: 105,
        location: "Los Gatos, CA / Remote",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=netflix",
        category: "Code & Programming",
        experience: "6+ Years",
        education: "Bachelor Degree",
        postedDate: "01 Aug, 2026",
        expirationDate: "01 Sep, 2026",
        description: "Drive the UI architecture of Netflix web products. Work on performance optimization, responsive layouts, and rich micro-animations that deliver world-class video streaming experiences.",
        responsibilities: [
            "Architect performant React applications with state-of-the-art styling.",
            "Optimize render pipelines and DOM performance across browsers.",
            "Mentor junior engineers and establish clean codebase conventions."
        ],
        requirements: [
            "Mastery of React, JavaScript/TypeScript, and modern CSS/Tailwind.",
            "Experience scaling high-traffic web applications to millions of users."
        ]
    }
];

export const MOCK_COMPANIES = [
    {
        id: 101,
        name: "Google Inc.",
        industry: "Information Technology",
        employees: "10,000+",
        location: "Mountain View, CA",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=google",
        openJobsCount: 14,
        established: "1998",
        website: "https://google.com",
        email: "careers@google.com",
        phone: "+1 (650) 253-0000",
        about: "Google's mission is to organize the world's information and make it universally accessible and useful. Through products and platforms like Search, Maps, Gmail, Android, Google Play, Chrome and YouTube, Google plays a meaningful role in the daily lives of billions of people."
    },
    {
        id: 102,
        name: "Apple Inc.",
        industry: "Consumer Electronics & Software",
        employees: "10,000+",
        location: "Cupertino, CA",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=apple",
        openJobsCount: 8,
        established: "1976",
        website: "https://apple.com",
        email: "jobs@apple.com",
        phone: "+1 (408) 996-1010",
        about: "Apple leads the world in innovation with iPhone, iPad, Mac, Apple Watch and Apple TV. Apple’s software platforms provide seamless experiences across devices and empower people with breakthrough services including the App Store, Apple Music, Apple Pay and iCloud."
    },
    {
        id: 103,
        name: "Microsoft",
        industry: "Cloud & Software Solutions",
        employees: "10,000+",
        location: "Redmond, WA",
        logo: "https://api.dicebear.com/7.x/identicon/svg?seed=microsoft",
        openJobsCount: 19,
        established: "1975",
        website: "https://microsoft.com",
        email: "recruiting@microsoft.com",
        phone: "+1 (425) 882-8080",
        about: "Microsoft enables digital transformation for the era of an intelligent cloud and an intelligent edge. Its mission is to empower every person and every organization on the planet to achieve more."
    }
];

export const MOCK_BLOGS = [
    {
        id: 1,
        title: "10 Tips to Ace Your Remote Frontend Developer Interview",
        category: "Career Advice",
        date: "12 Aug, 2026",
        author: "Sarah Jenkins",
        authorRole: "Technical Recruiter",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
        excerpt: "Preparing for a tech interview in 2026 requires more than just knowing syntax. Discover how to highlight problem-solving skills, system design, and collaborative communication.",
        content: `
            <p>Landing a job as a senior developer or frontend specialist in today's competitive landscape demands a strategic mix of technical depth and polished communication. Here are 10 actionable insights from top tech recruiters:</p>
            <h3>1. Master the Fundamentals Before Frameworks</h3>
            <p>While frameworks like React and Next.js evolve rapidly, interviewer evaluation heavily leans on solid JavaScript standards, DOM performance, and clean code architecture.</p>
            <h3>2. Communication During Live Coding</h3>
            <p>Always talk through your thought process aloud. Interviewers are as interested in how you approach unexpected edge cases as they are in your final working code.</p>
        `
    },
    {
        id: 2,
        title: "The Future of AI in Hiring & Job Portals",
        category: "Industry Trends",
        date: "08 Aug, 2026",
        author: "Alex Rivers",
        authorRole: "AI Lead Architect",
        authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80",
        excerpt: "Explore how automated resume parsing, skill matching algorithms, and interactive candidate profile wizards are revolutionizing recruitment for global companies.",
        content: `
            <p>Artificial intelligence is redefining how candidates find opportunities and how companies source top talent. With automated skills verification and real-time candidate matching, hiring velocity has accelerated by over 40%.</p>
        `
    }
];

export const MOCK_USER = {
    id: 1,
    name: "Alex Morgan",
    email: "alex.morgan@example.com",
    role: "candidate",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    phone: "+1 (555) 234-5678",
    headline: "Senior Frontend Engineer & UI/UX Specialist",
    biography: "Passionate software engineer with 6+ years of experience building modern, accessible, and ultra-responsive web applications using React, Tailwind CSS, and TypeScript.",
    location: "San Francisco, CA",
    appliedJobsCount: 12,
    favoriteJobsCount: 8,
    jobAlertsCount: 5,
    resumeUploaded: true,
    resumeName: "Alex_Morgan_Resume_2026.pdf"
};

export const MOCK_ADMIN_STATS = {
    totalCandidates: 24890,
    totalEmployers: 1240,
    totalActiveJobs: 8930,
    pendingApprovals: 18,
};
