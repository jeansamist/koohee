import { AuthCard } from '@/components/auth/auth-card';
import { TwoFactorSetupForm } from '@/components/forms/two-factor-setup.form';
import { TextLink } from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Head } from '@inertiajs/react';
import { ChevronDownIcon, CopyIcon, QrCodeIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { toast } from 'sonner';

interface TwoFactorSetupProps {
    /** The QR code as an image URL (a data URL works). */
    qrCode?: string;
    /** The same secret, for typing in by hand. */
    secret?: string;
}

const Step = ({ number, title, children }: { number: number; title: string; children: ReactNode }) => (
    <li className="flex gap-4">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {number}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-4">
            <p className="pt-0.5 text-sm text-pretty">{title}</p>
            {children}
        </div>
    </li>
);

export default function TwoFactorSetup({ qrCode, secret }: TwoFactorSetupProps) {
    const copySecret = async () => {
        if (!secret) return;
        await navigator.clipboard.writeText(secret);
        toast.success('Key copied.');
    };

    return (
        <>
            <Head title="Protect your account — Koohee" />

            <AuthCard
                title="Add a second lock to your account."
                description="Your calls can carry contract terms, medical details, strategy. A second step makes sure they stay yours, even if your password leaks."
                footer={<TextLink href="/">Not now</TextLink>}
            >
                <ol className="flex flex-col gap-8">
                    <Step
                        number={1}
                        title="Scan this code with your authenticator app (Google Authenticator, 1Password, Authy or similar)."
                    >
                        <div className="flex size-44 items-center justify-center self-start rounded-2xl border bg-white p-3">
                            {qrCode ? (
                                <img src={qrCode} alt="QR code for your authenticator app" className="size-full" />
                            ) : (
                                <QrCodeIcon className="size-16 text-muted-foreground" aria-label="QR code" />
                            )}
                        </div>

                        <Collapsible>
                            <CollapsibleTrigger className="group flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">
                                Can't scan it? Enter this key manually
                                <ChevronDownIcon className="size-4 transition-transform group-data-[panel-open]:rotate-180" />
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                                <div className="mt-3 flex items-center gap-2 rounded-2xl bg-muted px-4 py-3">
                                    <code className="flex-1 font-mono text-sm tracking-wider break-all">
                                        {secret?.match(/.{1,4}/g)?.join(' ') ?? '•••• •••• •••• ••••'}
                                    </code>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Copy key"
                                        disabled={!secret}
                                        onClick={copySecret}
                                    >
                                        <CopyIcon />
                                    </Button>
                                </div>
                            </CollapsibleContent>
                        </Collapsible>
                    </Step>

                    <Step number={2} title="Type the 6-digit code your app now shows.">
                        <TwoFactorSetupForm />
                    </Step>
                </ol>
            </AuthCard>
        </>
    );
}
