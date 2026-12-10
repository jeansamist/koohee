import { AuthCard } from '@/components/auth/auth-card';
import { VerifyEmailForm } from '@/components/forms/verify-email.form';
import { TextLink } from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { formatCountdown, useCountdown } from '@/hooks/use-countdown';
import { submit } from '@/lib/submit';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'sonner';

interface VerifyEmailProps {
    email?: string;
    /** Seconds before another code may be sent. */
    resendIn?: number;
}

export default function VerifyEmail({ email, resendIn = 60 }: VerifyEmailProps) {
    const countdown = useCountdown(resendIn);
    const [resending, setResending] = useState(false);

    const resend = async () => {
        setResending(true);
        try {
            await submit('post', '/auth/verify-email/resend', {}, { preserveState: true, preserveScroll: true });
            toast.success(`A new code is on its way to ${email ?? 'your inbox'}.`);
            countdown.restart();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Something went wrong');
        } finally {
            setResending(false);
        }
    };

    return (
        <>
            <Head title="Confirm your email — Koohee" />

            <AuthCard
                title="One last check."
                description={
                    <>
                        We sent a 6-digit code to{' '}
                        <strong className="font-semibold text-foreground">{email ?? 'your email address'}</strong>.
                        Enter it below to confirm this address belongs to you.
                    </>
                }
                footer={
                    <>
                        {countdown.done ? (
                            <Button variant="link" disabled={resending} onClick={resend}>
                                Send a new code
                            </Button>
                        ) : (
                            <p aria-live="polite">New code available in {formatCountdown(countdown.left)}</p>
                        )}
                        <p>
                            Wrong address? <TextLink href="/auth/sign-up">Change it</TextLink>
                        </p>
                        <p className="mt-4 rounded-2xl bg-muted px-4 py-3 text-xs text-pretty">
                            Nothing yet? Look in your spam or promotions folder. Our emails come from{' '}
                            <span className="font-medium text-foreground">no-reply@koohee.com</span>.
                        </p>
                    </>
                }
            >
                <VerifyEmailForm />
            </AuthCard>
        </>
    );
}
