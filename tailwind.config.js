import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: {
                    DEFAULT: '#0A65CC',
                    hover: '#0851A8',
                    light: '#E7F0FA',
                    soft: '#F1F2F4',
                },
                job: {
                    dark: '#18191C',
                    gray: '#767E94',
                    lightGray: '#F1F2F4',
                    border: '#E4E5E8',
                }
            }
        },
    },

    plugins: [forms],
};
