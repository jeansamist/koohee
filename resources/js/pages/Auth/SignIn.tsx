import { AuthCard } from '@/components/auth/auth-card';
import { SignInForm } from '@/components/forms/sign-in.form';
import { SocialAuthButtons } from '@/components/social-auth-buttons';
import { TextLink } from '@/components/text-link';
import { FieldSeparator } from '@/components/ui/field';
import { Head } from '@inertiajs/react';

export default function SignIn() {
    return (
        <>
            <Head title="Koohee — Back to your conversations" />

            <AuthCard
                title="Good to hear from you again."
                description="Your meetings, contacts and language settings are exactly where you left them."
                footer={
                    <p>
                        New to Koohee? <TextLink href="/auth/sign-up">Get set up in under a minute</TextLink>
                    </p>
                }
            >
                <SocialAuthButtons sso />
                <FieldSeparator>or with your email</FieldSeparator>
                <SignInForm />
            </AuthCard>
        </>
    );
}
