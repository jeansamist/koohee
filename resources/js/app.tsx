import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';

/** Pages with one task and no app chrome: auth, onboarding, invitations, the guest lobby. */
const focusedPages = ['Auth/', 'Onboarding/', 'Invitations/', 'Meetings/Join'];

void createInertiaApp({
    serverHead: true,
    layout: (name) => {
        if (focusedPages.some((prefix) => name.startsWith(prefix))) return AuthLayout;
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
