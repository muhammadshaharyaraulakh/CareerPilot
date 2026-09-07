export const MOCK_CATEGORIES = [
    { id: 1, name: "Graphics & Design", openJobs: "29,747", icon: "Paintbrush" },
    { id: 2, name: "Code & Programming", openJobs: "50,364", icon: "Code" },
    { id: 3, name: "Digital Marketing", openJobs: "21,041", icon: "Megaphone" },
    { id: 4, name: "Video & Animation", openJobs: "1,537", icon: "Video" },
    { id: 5, name: "Music & Audio", openJobs: "2,049", icon: "Music" },
    { id: 6, name: "Account & Finance", openJobs: "16,842", icon: "Briefcase" },
    { id: 7, name: "Health & Care", openJobs: "28,200", icon: "HeartPulse" },
    { id: 8, name: "Data & Science", openJobs: "14,200", icon: "Database" },
    { id: 9, name: "AI & Machine Learning", openJobs: "35,420", icon: "Cpu" },
    { id: 10, name: "UI/UX Design", openJobs: "18,910", icon: "Layout" },
    { id: 11, name: "Project Management", openJobs: "24,800", icon: "Kanban" },
    { id: 12, name: "Customer Support", openJobs: "41,250", icon: "Headphones" },
    { id: 13, name: "Sales & Business Dev", openJobs: "31,670", icon: "TrendingUp" },
    { id: 14, name: "Writing & Translation", openJobs: "12,430", icon: "PenTool" },
    { id: 15, name: "Cyber Security", openJobs: "19,850", icon: "Shield" },
    { id: 16, name: "Cloud & DevOps", openJobs: "27,310", icon: "Cloud" },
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
        logo: "/images/about/google.svg",
        category: "Code & Programming",
        experience: "2-3 Years",
        education: "Bachelor Degree",
        postedDate: "12 Aug, 2026",
        expirationDate: "12 Sep, 2026",
        description: "We are searching for a patient, articulate, and technically proficient Technical Support Specialist to join our global engineering team.",
        responsibilities: [
            "Provide first-line technical support via live chat, tickets, and video calls.",
            "Diagnose API integration bottlenecks and frontend rendering issues."
        ],
        requirements: [
            "Strong familiarity with JavaScript, React, and RESTful APIs.",
            "Minimum 2 years experience in a technical support role."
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
        logo: "/images/about/apple.svg",
        category: "Graphics & Design",
        experience: "5+ Years",
        education: "Master Degree",
        postedDate: "10 Aug, 2026",
        expirationDate: "10 Sep, 2026",
        description: "Apple is looking for an extraordinary Senior UX Designer to shape next-generation digital interfaces.",
        responsibilities: [
            "Lead end-to-end UX architecture for desktop and web applications.",
            "Deliver high-fidelity interactive prototypes in Figma."
        ],
        requirements: [
            "5+ years of UX/UI design experience in high-growth product companies."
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
        logo: "/images/about/microsoft.svg",
        category: "Digital Marketing",
        experience: "Fresh Graduate",
        education: "Bachelor Degree",
        postedDate: "08 Aug, 2026",
        expirationDate: "08 Sep, 2026",
        description: "Join Microsoft's Global Marketing team as a Marketing Officer Intern.",
        responsibilities: [
            "Assist in planning and publishing multi-channel digital campaigns."
        ],
        requirements: [
            "Recent graduate or final year student in Marketing/Communications."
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
        logo: "/images/about/figma.svg",
        category: "Graphics & Design",
        experience: "1-2 Years",
        education: "Bachelor Degree",
        postedDate: "05 Aug, 2026",
        expirationDate: "05 Sep, 2026",
        description: "Figma is seeking a creative Junior Graphic Designer to produce striking visual content.",
        responsibilities: [
            "Create illustrations, social graphics, and marketing collaterals."
        ],
        requirements: [
            "Proficiency in Adobe Creative Cloud and Figma."
        ]
    },
    {
        id: 5,
        title: "Senior Product Designer",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$90,000 to $130,000",
        salaryPeriod: "USD / Yearly",
        company: "Dribbble",
        companyId: 105,
        location: "San Francisco, CA / Remote",
        logo: "/images/about/dribbble.svg",
        category: "Graphics & Design",
        experience: "4+ Years",
        education: "Bachelor Degree",
        postedDate: "04 Aug, 2026",
        expirationDate: "04 Sep, 2026",
        description: "Dribbble is looking for a Lead Product Designer to shape creative showcase experiences.",
        responsibilities: [
            "Design inspirational community features and design showcase tools."
        ],
        requirements: [
            "Deep mastery of product design, typography, and visual systems."
        ]
    },
    {
        id: 6,
        title: "Cloud Solutions Architect",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$130,000 to $170,000",
        salaryPeriod: "USD / Yearly",
        company: "Amazon",
        companyId: 106,
        location: "Seattle, WA / Remote",
        logo: "/images/about/amazon.svg",
        category: "Code & Programming",
        experience: "5+ Years",
        education: "Bachelor Degree",
        postedDate: "02 Aug, 2026",
        expirationDate: "02 Sep, 2026",
        description: "AWS Cloud Solutions team is looking for a Cloud Architect to help clients scale infrastructure.",
        responsibilities: [
            "Design highly available serverless and containerized cloud architectures."
        ],
        requirements: [
            "Hands-on experience with AWS cloud services, Kubernetes, and Terraform."
        ]
    },
    {
        id: 7,
        title: "Senior Full Stack Engineer",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$85,000 to $120,000",
        salaryPeriod: "USD / Yearly",
        company: "Google Inc.",
        companyId: 101,
        location: "Mountain View, CA / Remote",
        logo: "/images/about/google.svg",
        category: "Code & Programming",
        experience: "4-5 Years",
        education: "Bachelor Degree",
        postedDate: "14 Aug, 2026",
        expirationDate: "14 Sep, 2026",
        description: "Google is looking for a skilled Senior Full Stack Engineer to build scalable web applications and developer tools.",
        responsibilities: [
            "Develop high performance frontend interfaces and backend microservices.",
            "Collaborate with product and UX teams to build delightful user experiences."
        ],
        requirements: [
            "Proficiency in React, TypeScript, Node.js, and cloud architectures.",
            "Strong foundation in data structures, algorithms, and system design."
        ]
    },
    {
        id: 8,
        title: "Lead iOS Developer",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$110,000 to $150,000",
        salaryPeriod: "USD / Yearly",
        company: "Apple Inc.",
        companyId: 102,
        location: "Cupertino, CA / Hybrid",
        logo: "/images/about/apple.svg",
        category: "Code & Programming",
        experience: "5+ Years",
        education: "Bachelor Degree",
        postedDate: "15 Aug, 2026",
        expirationDate: "15 Sep, 2026",
        description: "Apple is seeking a Lead iOS Developer to deliver world-class consumer mobile experiences.",
        responsibilities: [
            "Architect and develop fluid, highly optimized iOS application features in Swift.",
            "Mentor junior engineers and maintain rigorous code quality and testing standards."
        ],
        requirements: [
            "5+ years of native iOS development with Swift and SwiftUI.",
            "Experience publishing and maintaining top-rated App Store applications."
        ]
    },
    {
        id: 9,
        title: "Product Marketing Specialist",
        type: "FULL TIME",
        typeColor: "bg-[#E8F1FF] text-[#0A65CC]",
        salary: "$60,000 to $85,000",
        salaryPeriod: "USD / Yearly",
        company: "Microsoft",
        companyId: 103,
        location: "Seattle, WA / Remote",
        logo: "/images/about/microsoft.svg",
        category: "Digital Marketing",
        experience: "3+ Years",
        education: "Bachelor Degree",
        postedDate: "16 Aug, 2026",
        expirationDate: "16 Sep, 2026",
        description: "Microsoft's Cloud Marketing group is seeking a Product Marketing Specialist to drive go-to-market strategies.",
        responsibilities: [
            "Craft compelling product positioning and messaging for enterprise software.",
            "Analyze marketing analytics and lead conversion metrics across digital channels."
        ],
        requirements: [
            "3+ years product marketing or digital growth experience in SaaS/tech.",
            "Exceptional storytelling, presentation, and data analysis skills."
        ]
    }
];

export const MOCK_COMPANIES = [
    {
        id: 101,
        name: "Dribbble",
        industry: "Design & Creative Community",
        employees: "500+",
        location: "San Francisco, CA",
        logo: "/images/about/dribbble.svg",
        openJobsCount: 12,
        is_featured: true,
        established: "2009",
        website: "https://dribbble.com",
        email: "careers@dribbble.com",
        phone: "+1 (415) 555-0199",
        about: "Dribbble is the leading destination to find & showcase creative work and home to the world's best design professionals."
    },
    {
        id: 102,
        name: "Google Inc.",
        industry: "Information Technology",
        employees: "10,000+",
        location: "Mountain View, CA",
        logo: "/images/about/google.svg",
        openJobsCount: 14,
        is_featured: true,
        established: "1998",
        website: "https://google.com",
        email: "careers@google.com",
        phone: "+1 (650) 253-0000",
        about: "Google's mission is to organize the world's information and make it universally accessible and useful."
    },
    {
        id: 103,
        name: "Microsoft",
        industry: "Cloud & Software Solutions",
        employees: "10,000+",
        location: "Redmond, WA",
        logo: "/images/about/microsoft.svg",
        openJobsCount: 19,
        is_featured: true,
        established: "1975",
        website: "https://microsoft.com",
        email: "recruiting@microsoft.com",
        phone: "+1 (425) 882-8080",
        about: "Microsoft enables digital transformation for the era of an intelligent cloud and an intelligent edge."
    },
    {
        id: 104,
        name: "Apple Inc.",
        industry: "Consumer Electronics & Software",
        employees: "10,000+",
        location: "Cupertino, CA",
        logo: "/images/about/apple.svg",
        openJobsCount: 8,
        is_featured: true,
        established: "1976",
        website: "https://apple.com",
        email: "jobs@apple.com",
        phone: "+1 (408) 996-1010",
        about: "Apple leads the world in innovation with iPhone, iPad, Mac, Apple Watch and Apple TV."
    },
    {
        id: 105,
        name: "Amazon",
        industry: "E-Commerce & Cloud Computing",
        employees: "10,000+",
        location: "Seattle, WA",
        logo: "/images/about/amazon.svg",
        openJobsCount: 24,
        is_featured: true,
        established: "1994",
        website: "https://amazon.com",
        email: "careers@amazon.com",
        phone: "+1 (206) 266-1000",
        about: "Amazon is guided by four principles: customer obsession, passion for invention, commitment to operational excellence, and long-term thinking."
    },
    {
        id: 106,
        name: "Figma Inc.",
        industry: "Design Software & Collaboration",
        employees: "1,000+",
        location: "San Francisco, CA",
        logo: "/images/about/figma.svg",
        openJobsCount: 15,
        is_featured: true,
        established: "2012",
        website: "https://figma.com",
        email: "careers@figma.com",
        phone: "+1 (415) 800-3446",
        about: "Figma connects everyone in the design process so teams can deliver better products, faster."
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
        authorAvatar: "/images/blog/author-1.webp",
        readTime: "6 min read",
        image: "/images/blog/blog-1.webp",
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
        authorAvatar: "/images/blog/author-2.webp",
        readTime: "4 min read",
        image: "/images/blog/blog-2.webp",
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
    avatar: "/images/users/avatar.webp",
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
