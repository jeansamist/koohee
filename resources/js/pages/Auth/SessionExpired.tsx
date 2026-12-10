import { AuthCard } from '@/components/auth/auth-card';
import { ButtonLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function SessionExpired() {
    return (
        <>
            <Head title="Session expired — Koohee" />
            <AuthCard
                title="You've been away for a while."
                description="For your security, we closed your session. Your meetings and settings haven't changed."
            >
                <ButtonLink href="/auth/sign-in">Return to Koohee</ButtonLink>
            </AuthCard>
        </>
    );
}
