import { AuthCard } from '@/components/auth/auth-card';
import { ButtonLink } from '@/components/text-link';
import { Head } from '@inertiajs/react';

export default function LinkExpired() {
    return (
        <>
            <Head title="Link expired — Koohee" />
            <AuthCard
                title="This link has run its course."
                description="The links we send expire quickly so nobody else can use them. Request a new one below."
            >
                <ButtonLink href="/auth/sign-in">Send me a new link</ButtonLink>
            </AuthCard>
        </>
    );
}
