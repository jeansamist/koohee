import { AuthCard } from '@/components/auth/auth-card';
import { BackupCodeChallengeForm, TwoFactorChallengeForm } from '@/components/forms/two-factor-challenge.form';
import { TextLink } from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

interface TwoFactorChallengeProps {
    /** How the code reaches the user: an authenticator app, or a text message. */
    method?: 'app' | 'sms';
    /** The last four digits of the phone number, for SMS. */
    last4?: string;
}

export default function TwoFactorChallenge({ method = 'app', last4 }: TwoFactorChallengeProps) {
    const [useBackup, setUseBackup] = useState(false);

    const description = useBackup
        ? 'Enter one of the backup codes you saved when you turned on two-step verification.'
        : method === 'sms'
          ? `We texted a code to the number ending in ${last4 ?? '····'}.`
          : 'Enter the 6-digit code shown in your authenticator app.';

    return (
        <>
            <Head title="Verify it's you — Koohee" />

            <AuthCard
                title="Just making sure it's you."
                description={description}
                footer={
                    <>
                        <Button variant="link" onClick={() => setUseBackup((current) => !current)}>
                            {useBackup
                                ? `Use the code from my ${method === 'sms' ? 'phone' : 'authenticator'} instead`
                                : 'Use a backup code instead'}
                        </Button>
                        <TextLink href="/auth/recovery">I no longer have access to my authenticator</TextLink>
                    </>
                }
            >
                {useBackup ? <BackupCodeChallengeForm /> : <TwoFactorChallengeForm />}
            </AuthCard>
        </>
    );
}
