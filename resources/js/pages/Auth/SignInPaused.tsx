import { AuthCard } from '@/components/auth/auth-card';
import { ButtonLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function SignInPaused() {
    return (
        <>
            <Head title="Sign-in paused — Koohee" />
            <AuthCard
                title="Too many attempts."
                description="We've paused sign-in for this account for 15 minutes. If those attempts weren't yours, reset your password now."
            >
                <div className="flex flex-col gap-2">
                    <ButtonLink href="/auth/forgot-password">Reset my password</ButtonLink>
                    <ButtonLink href="/" variant="outline">
                        Try again later
                    </ButtonLink>
                </div>
            </AuthCard>
        </>
    );
}
