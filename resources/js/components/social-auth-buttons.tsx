import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import Apple from '@thesvg/react/apple';
import Google from '@thesvg/react/google';
import Microsoft from '@thesvg/react/microsoft';
import { Building2Icon } from 'lucide-react';

const providers = [
    { id: 'google', label: 'Continue with Google', logo: <Google className="size-4" /> },
    { id: 'microsoft', label: 'Continue with Microsoft', logo: <Microsoft className="size-4" /> },
    // Apple's own logo is one colour: follow the text so it shows in both themes.
    { id: 'apple', label: 'Continue with Apple', logo: <Apple variant="mono" className="size-4" /> },
] as const;

const buttonClass = cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'w-full gap-2');

/**
 * OAuth leaves the app, so the providers are plain links rather than Inertia
 * visits: the provider's consent page is a full page load. Single sign-on
 * first asks for the work email in the app, so that one is an Inertia link.
 */
const SocialAuthButtons = ({ sso = false }: { sso?: boolean }) => (
    <div className="flex flex-col gap-2">
        {providers.map(({ id, label, logo }) => (
            <a key={id} href={`/auth/${id}/redirect`} className={buttonClass}>
                {logo}
                {label}
            </a>
        ))}
        {sso ? (
            <Link href="/auth/sso" className={buttonClass}>
                <Building2Icon className="size-4" />
                Continue with single sign-on
            </Link>
        ) : null}
    </div>
);

export { SocialAuthButtons };
