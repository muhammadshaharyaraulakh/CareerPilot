import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@inertiajs/react': path.resolve(__dirname, './src/utils/navigationShim.jsx'),
        },
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    'vendor-react': ['react', 'react-dom', 'react-router-dom'],
                    'vendor-framer': ['framer-motion'],
                    'vendor-icons': ['lucide-react', '@heroicons/react/24/outline'],
                },
            },
        },
        chunkSizeWarningLimit: 800,
    },
});
