import React, { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { MOCK_USER } from '../data/mockData';

export const Head = ({ title, children }) => {
    useEffect(() => {
        if (title) {
            document.title = title;
        }
    }, [title]);
    return <>{children}</>;
};

export const Link = React.forwardRef(({ href, to, children, className, onClick, method, ...props }, ref) => {
    const navigate = useNavigate();
    const targetPath = to || href || '#';

    const handleClick = (e) => {
        if (onClick) onClick(e);
        if (method && method.toLowerCase() !== 'get') {
            e.preventDefault();
            navigate(targetPath);
        }
    };

    if (targetPath.startsWith('http') || targetPath.startsWith('mailto:')) {
        return (
            <a ref={ref} href={targetPath} className={className} onClick={onClick} {...props}>
                {children}
            </a>
        );
    }

    return (
        <RouterLink ref={ref} to={targetPath} className={className} onClick={handleClick} {...props}>
            {children}
        </RouterLink>
    );
});

export const router = {
    visit: (url) => {
        window.location.hash = '#' + url;
    },
    get: (url) => {
        window.location.hash = '#' + url;
    },
    post: (url, data, options = {}) => {
        if (options.onSuccess) options.onSuccess();
    },
    put: (url, data, options = {}) => {
        if (options.onSuccess) options.onSuccess();
    },
    delete: (url, options = {}) => {
        if (options.onSuccess) options.onSuccess();
    },
    reload: () => {
        window.location.reload();
    }
};

export const useForm = (initialData = {}) => {
    const [data, setDataState] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);
    const [recentlySuccessful, setRecentlySuccessful] = useState(false);

    const setData = (keyOrObject, value) => {
        if (typeof keyOrObject === 'string') {
            setDataState(prev => ({ ...prev, [keyOrObject]: value }));
        } else if (typeof keyOrObject === 'object') {
            setDataState(prev => ({ ...prev, ...keyOrObject }));
        }
    };

    const submit = (method, url, options = {}) => {
        setProcessing(true);
        setTimeout(() => {
            setProcessing(false);
            setRecentlySuccessful(true);
            if (options.onSuccess) options.onSuccess();
            setTimeout(() => setRecentlySuccessful(false), 3000);
        }, 400);
    };

    return {
        data,
        setData,
        errors,
        setErrors,
        processing,
        recentlySuccessful,
        post: (url, options) => submit('post', url, options),
        put: (url, options) => submit('put', url, options),
        patch: (url, options) => submit('patch', url, options),
        delete: (url, options) => submit('delete', url, options),
        reset: (...fields) => {
            if (fields.length === 0) {
                setDataState(initialData);
            } else {
                const newData = { ...data };
                fields.forEach(f => { newData[f] = initialData[f] || ''; });
                setDataState(newData);
            }
        },
        clearErrors: () => setErrors({}),
    };
};

export const usePage = () => {
    const location = useLocation();
    return {
        props: {
            auth: {
                user: MOCK_USER,
            },
            errors: {},
            flash: {},
        },
        url: location.pathname,
    };
};

export const route = (name, params) => {
    const routeMap = {
        'welcome': '/',
        'home': '/',
        'FindJob': '/find-job',
        'find-job': '/find-job',
        'job-details': params ? `/job-details/${params}` : '/job-details/1',
        'job.show': params ? `/job-details/${params}` : '/job-details/1',
        'FindEmployers': '/find-employers',
        'find-employers': '/find-employers',
        'CandidateDashboard': '/candidate-dashboard',
        'candidate-dashboard': '/candidate-dashboard',
        'CompanyDashboard': '/employer-dashboard',
        'company-dashboard': '/employer-dashboard',
        'employer-dashboard': '/employer-dashboard',
        'CompanyProfile': '/company-profile',
        'company-profile': '/company-profile',
        'AdminDashboard': '/admin-dashboard',
        'admin-dashboard': '/admin-dashboard',
        'AllBlogs': '/blogs',
        'blogs': '/blogs',
        'blog-details': params ? `/blog/${params}` : '/blog/1',
        'about': '/about',
        'About': '/about',
        'contact': '/contact',
        'Contact': '/contact',
        'faq': '/faq',
        'Faq': '/faq',
        'terms': '/terms',
        'ComingSoon': '/coming-soon',
        'coming-soon': '/coming-soon',
        '403': '/403',
        '404': '/404',
        'login': '/login',
        'register': '/register',
        'password.request': '/forgot-password',
        'password.reset': '/reset-password',
        'verification.notice': '/verify-email',
        'password.confirm': '/confirm-password',
        'profile.edit': '/profile',
        'profile': '/profile',
        'logout': '/login',
    };

    return routeMap[name] || `/${name.replace('.', '/')}`;
};

if (typeof window !== 'undefined') {
    window.route = route;
}
