import { AuthCard } from '@/components/auth/auth-card';
import { BackupCodesForm } from '@/components/forms/backup-codes.form';
import { Button } from '@/components/ui/button';
import { Head } from '@inertiajs/react';
import { CopyIcon, DownloadIcon, PrinterIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function BackupCodes({ codes = [] }: { codes?: string[] }) {
    const ready = codes.length > 0;
    const text = codes.join('\n');

    const download = () => {
        const url = URL.createObjectURL(new Blob([`Koohee backup codes\n\n${text}\n`], { type: 'text/plain' }));
        const link = Object.assign(document.createElement('a'), { href: url, download: 'koohee-backup-codes.txt' });
        link.click();
        URL.revokeObjectURL(url);
    };

    const copy = async () => {
        await navigator.clipboard.writeText(text);
        toast.success('Codes copied.');
    };

    const actions = [
        { label: 'Download', icon: DownloadIcon, onClick: download },
        { label: 'Copy', icon: CopyIcon, onClick: copy },
        { label: 'Print', icon: PrinterIcon, onClick: () => window.print() },
    ];

    return (
        <>
            <Head title="Save your backup codes — Koohee" />

            <AuthCard
                title="Keep these somewhere safe."
                description="Each code works once. If you lose your phone, they're your way back into your account. We won't show them again."
            >
                <ul className="grid grid-cols-2 gap-2 rounded-3xl bg-muted p-4 font-mono text-sm tracking-wider">
                    {(ready ? codes : Array.from({ length: 10 }, () => '••••-••••')).map((code, index) => (
                        <li key={index} className="rounded-xl bg-background px-3 py-2 text-center">
                            {code}
                        </li>
                    ))}
                </ul>

                <div className="grid grid-cols-3 gap-2">
                    {actions.map(({ label, icon: Icon, onClick }) => (
                        <Button key={label} type="button" variant="outline" disabled={!ready} onClick={onClick}>
                            <Icon />
                            {label}
                        </Button>
                    ))}
                </div>

                <BackupCodesForm />
            </AuthCard>
        </>
    );
}
