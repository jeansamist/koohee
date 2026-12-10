import { AuthCard } from '@/components/auth/auth-card';
import { ResetPasswordForm } from '@/components/forms/reset-password.form';
import { Head } from '@inertiajs/react';

export default function ResetPassword({ token, email }: { token?: string; email?: string }) {
    return (
        <>
            <Head title="Choose a new password — Koohee" />

            <AuthCard
                title="A fresh start for your account."
                description="Choose a password you haven't used on Koohee before."
            >
                <ResetPasswordForm token={token} email={email} />
            </AuthCard>
        </>
    );
}
