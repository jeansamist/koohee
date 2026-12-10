import { AuthCard } from '@/components/auth/auth-card';
import { EnvelopeIllustration } from '@/components/auth/envelope-illustration';
import { TextLink } from '@/components/text-link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Head, Link } from '@inertiajs/react';
import Gmail from '@thesvg/react/gmail';
import MicrosoftOutlook from '@thesvg/react/microsoft-outlook';

const inboxes = [
    { label: 'Open Gmail', href: 'https://mail.google.com', logo: <Gmail className="size-4" /> },
    { label: 'Open Outlook', href: 'https://outlook.live.com/mail', logo: <MicrosoftOutlook className="size-4" /> },
];

export default function MagicLinkSent({ email }: { email?: string }) {
    return (
        <>
            <Head title="Check your inbox — Koohee" />

            <AuthCard
                title={
                    <span className="flex flex-col items-start gap-6">
                        <EnvelopeIllustration />
                        Your link is on its way.
                    </span>
                }
                description={
                    <>
                        Open the email we sent to{' '}
                        <strong className="font-semibold text-foreground">{email ?? 'your inbox'}</strong> and tap the
                        link inside. It works once and expires in 15 minutes.
                    </>
                }
                footer={
                    <>
                        <Link
                            href="/auth/magic-link"
                            method="post"
                            data={{ email: email ?? '' }}
                            as="button"
                            className="font-medium text-foreground underline-offset-4 hover:underline"
                        >
                            Send it again
                        </Link>
                        <TextLink href="/auth/sign-in">Use my password instead</TextLink>
                    </>
                }
            >
                <div className="grid gap-2 sm:grid-cols-2">
                    {inboxes.map((inbox) => (
                        <a
                            key={inbox.href}
                            href={inbox.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'gap-2')}
                        >
                            {inbox.logo}
                            {inbox.label}
                        </a>
                    ))}
                </div>
            </AuthCard>
        </>
    );
}
