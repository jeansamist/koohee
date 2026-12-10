import { AuthCard } from '@/components/auth/auth-card';
import { AccountRecoveryForm } from '@/components/forms/account-recovery.form';
import { Head } from '@inertiajs/react';

/** `requestedFor` switches to the confirmation once the request is in. */
export default function AccountRecovery({ requestedFor }: { requestedFor?: string }) {
    return (
        <>
            <Head title="Recover your account — Koohee" />

            {requestedFor ? (
                <AuthCard
                    title="Request received."
                    description={
                        <>
                            Our security team will contact you at{' '}
                            <strong className="font-semibold text-foreground">{requestedFor}</strong>. Keep an eye on
                            your inbox.
                        </>
                    }
                />
            ) : (
                <AuthCard
                    title="Lost your second factor?"
                    description="We'll confirm your identity another way. This can take up to 48 hours. We'd rather be slow than let the wrong person in."
                >
                    <AccountRecoveryForm />
                </AuthCard>
            )}
        </>
    );
}
