import { AuthCard } from '@/components/auth/auth-card';
import { ButtonLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function SignedOut() {
    return (
        <>
            <Head title="Signed out — Koohee" />
            <AuthCard title="You're signed out." description="Your next conversation is one click away.">
                <ButtonLink href="/auth/sign-in">Return to Koohee</ButtonLink>
            </AuthCard>
        </>
    );
}
