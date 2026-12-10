import { AuthCard } from '@/components/auth/auth-card';
import { OnboardingWorkspaceForm } from '@/components/forms/onboarding-workspace.form';
import { StepIndicator } from '@/components/onboarding/step-indicator';
import { Link } from '@inertiajs/react';
import { buttonVariants } from '@/components/ui/button';
import { Head } from '@inertiajs/react';
import { MailOpenIcon } from 'lucide-react';

interface PendingInvitation {
    id: string;
    workspace: string;
    inviter?: string;
}

export default function Workspace({ invitations = [] }: { invitations?: PendingInvitation[] }) {
    return (
        <>
            <Head title="Your workspace — Koohee" />
            <AuthCard width="xl" eyebrow={<StepIndicator step={3} />} title="Who will you be talking with?">
                {invitations.length > 0 ? (
                    <section className="flex flex-col gap-3 rounded-3xl bg-muted p-4">
                        <h2 className="flex items-center gap-2 text-sm font-medium">
                            <MailOpenIcon className="size-4 text-primary" />
                            {invitations.length} {invitations.length === 1 ? 'workspace is' : 'workspaces are'} waiting
                            for you
                        </h2>
                        <ul className="flex flex-col gap-2">
                            {invitations.map((invitation) => (
                                <li
                                    key={invitation.id}
                                    className="flex items-center justify-between gap-3 rounded-2xl bg-background px-4 py-2"
                                >
                                    <span className="min-w-0 truncate text-sm">
                                        <span className="font-medium">{invitation.workspace}</span>
                                        {invitation.inviter ? (
                                            <span className="text-muted-foreground"> · from {invitation.inviter}</span>
                                        ) : null}
                                    </span>
                                    <Link
                                        href={`/invitations/${invitation.id}/accept`}
                                        method="post"
                                        as="button"
                                        className={buttonVariants({ size: 'sm' })}
                                    >
                                        Join
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : null}

                <OnboardingWorkspaceForm />
            </AuthCard>
        </>
    );
}
