import { AuthCard } from '@/components/auth/auth-card';
import { SignUpForm } from '@/components/forms/sign-up.form';
import { SocialAuthButtons } from '@/components/social-auth-buttons';
import { FieldSeparator } from '@/components/ui/field';
import { Head } from '@inertiajs/react';

export default function SignUp() {
    return (
        <>
            <Head title="Get started with Koohee — Real-Time Multilingual Calls" />

            <AuthCard title="Get started with Koohee" description="Real-time multilingual calls.">
                <SocialAuthButtons />
                <FieldSeparator>or use your email</FieldSeparator>
                <SignUpForm />
            </AuthCard>
        </>
    );
}
