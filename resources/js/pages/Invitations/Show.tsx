import { AuthCard } from '@/components/auth/auth-card';
import { TextLink } from '@/components/text-link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';

interface InvitationProps {
    inviter?: string;
    workspace?: string;
    /** False once the invitation was used, revoked or has expired. */
    valid?: boolean;
}

export default function Show({ inviter = 'A teammate', workspace = 'their workspace', valid = true }: InvitationProps) {
    const path = usePage().url.split('?')[0];

    if (!valid) {
        return (
            <>
                <Head title={`Join ${workspace} on Koohee`} />
                <AuthCard
                    title="This invitation is no longer valid."
                    description={`Ask ${inviter} to send a new one.`}
                />
            </>
        );
    }

    return (
        <>
            <Head title={`Join ${workspace} on Koohee`} />
            <AuthCard
                title={`${inviter} wants you on ${workspace}.`}
                description="Join to see upcoming meetings and talk with your colleagues, each in your own language."
                footer={
                    <p>
                        Not you? <TextLink href="/auth/sign-in">Use another account</TextLink>
                    </p>
                }
            >
                <Link
                    href={`${path}/accept`}
                    method="post"
                    as="button"
                    className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
                >
                    Join {workspace}
                </Link>
            </AuthCard>
        </>
    );
}
