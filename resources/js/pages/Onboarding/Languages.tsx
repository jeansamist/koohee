import { AuthCard } from '@/components/auth/auth-card';
import { OnboardingLanguagesForm } from '@/components/forms/onboarding-languages.form';
import { StepIndicator } from '@/components/onboarding/step-indicator';
import { TextLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function Languages() {
    return (
        <>
            <Head title="Set up your languages — Koohee" />
            <AuthCard
                width="xl"
                eyebrow={<StepIndicator step={1} />}
                title="Which language do you think in?"
                description="Koohee translates what others say into this language, and what you say into theirs."
                footer={<TextLink href="/onboarding/devices">I'll do this later</TextLink>}
            >
                <OnboardingLanguagesForm />
            </AuthCard>
        </>
    );
}
