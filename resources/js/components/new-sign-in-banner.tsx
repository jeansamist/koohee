import { TextLink } from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { usePage } from '@inertiajs/react';
import { ShieldAlertIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

/** Shown after a sign-in from a device Koohee has not seen on this account. */
const NewSignInBanner = () => {
    const { newSignIn } = usePage().props;
    const [dismissed, setDismissed] = useState(false);

    if (!newSignIn || dismissed) return null;

    return (
        <div role="status" className="flex items-center gap-3 border-b bg-muted px-4 py-2 text-sm">
            <ShieldAlertIcon className="size-4 shrink-0 text-primary" />
            <p className="flex-1">
                New sign-in from {newSignIn.device} in {newSignIn.city}. Not you?{' '}
                <TextLink href="/auth/forgot-password">Secure your account</TextLink>
            </p>
            <Button variant="ghost" size="icon-sm" aria-label="Dismiss" onClick={() => setDismissed(true)}>
                <XIcon />
            </Button>
        </div>
    );
};

export { NewSignInBanner };
