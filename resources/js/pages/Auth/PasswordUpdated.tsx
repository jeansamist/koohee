import { AuthCard } from '@/components/auth/auth-card';
import { ButtonLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function PasswordUpdated() {
    return (
        <>
            <Head title="Password updated — Koohee" />

            <AuthCard
                title="Done. Your account is secure again."
                description="Your new password is active, and all other sessions have been closed."
            >
                <ButtonLink href="/">Continue to Koohee</ButtonLink>
            </AuthCard>
        </>
    );
}
