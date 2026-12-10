import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Apple from '@thesvg/react/apple';
import Google from '@thesvg/react/google';
import Microsoft from '@thesvg/react/microsoft';

const providers = [
    { id: 'google', label: 'Continue with Google', logo: <Google className="size-4" /> },
    { id: 'microsoft', label: 'Continue with Microsoft', logo: <Microsoft className="size-4" /> },
    // Apple's own logo is one colour: follow the text so it shows in both themes.
    { id: 'apple', label: 'Continue with Apple', logo: <Apple variant="mono" className="size-4" /> },
] as const;

/**
 * OAuth leaves the app, so these are plain links rather than Inertia visits:
 * the provider's consent page is a full page load.
 */
const SocialAuthButtons = () => (
    <div className="flex flex-col gap-2">
        {providers.map(({ id, label, logo }) => (
            <a
                key={id}
                href={`/auth/${id}/redirect`}
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'w-full gap-2')}
            >
                {logo}
                {label}
            </a>
        ))}
    </div>
);

export { SocialAuthButtons };
