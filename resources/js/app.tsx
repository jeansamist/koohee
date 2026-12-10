import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';

void createInertiaApp({
    serverHead: true,
    layout: (name) => {
        if (name.startsWith('Auth/')) return AuthLayout;
        if (name === 'Welcome' || name === 'Error') return null;
        return AppLayout;
    },
    progress: {
        color: '#F53003',
    },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
