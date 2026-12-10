import { AuthCard } from '@/components/auth/auth-card';
import { EmailOnlyForm } from '@/components/forms/email-only.form';
import { TextLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function SingleSignOn() {
    return (
        <>
            <Head title="Single sign-on — Koohee" />

            <AuthCard
                title="Signing in through your organization."
                description="Enter your work email. We'll redirect you to your company's login page."
                footer={<TextLink href="/auth/sign-in">Use email and password instead</TextLink>}
            >
                <EmailOnlyForm action="/auth/sso" label="Work email" submitLabel="Continue to my company login" />
            </AuthCard>
        </>
    );
}
