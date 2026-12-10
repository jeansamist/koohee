import { AuthCard } from '@/components/auth/auth-card';
import { EmailOnlyForm } from '@/components/forms/email-only.form';
import { TextLink } from '@/components/text-link';
import { Head, Link } from '@inertiajs/react';

/**
 * `sentTo` switches to the confirmation. It reads the same whether or not an
 * account exists, so the page cannot be used to find out who has one.
 */
export default function ForgotPassword({ sentTo }: { sentTo?: string }) {
    return (
        <>
            <Head title="Reset your password — Koohee" />

            {sentTo ? (
                <AuthCard
                    title="Check your email."
                    description={
                        <>
                            If an account exists for <strong className="font-semibold text-foreground">{sentTo}</strong>
                            , a reset link is waiting for you. It stays valid for 30 minutes.
                        </>
                    }
                    footer={
                        <p>
                            Didn't receive anything?{' '}
                            <Link
                                href="/auth/forgot-password"
                                method="post"
                                data={{ email: sentTo }}
                                as="button"
                                className="font-medium text-foreground underline-offset-4 hover:underline"
                            >
                                Send it again
                            </Link>
                        </p>
                    }
                />
            ) : (
                <AuthCard
                    title="Can't remember your password? It happens."
                    description="Enter the email linked to your account and we'll send you a secure link to choose a new one."
                    footer={<TextLink href="/auth/sign-in">It came back to me</TextLink>}
                >
                    <EmailOnlyForm action="/auth/forgot-password" label="Email" submitLabel="Send the reset link" />
                </AuthCard>
            )}
        </>
    );
}
