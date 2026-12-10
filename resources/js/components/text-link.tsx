import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

/** An inline Inertia link in the app's link style. */
const TextLink = ({ className, ...props }: ComponentProps<typeof Link>) => (
    <Link
        className={cn(
            'font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline',
            className,
        )}
        {...props}
    />
);

/** An Inertia link that looks like a button — navigation that should read as an action. */
const ButtonLink = ({
    variant,
    size = 'lg',
    className,
    ...props
}: Omit<ComponentProps<typeof Link>, 'size'> & VariantProps<typeof buttonVariants>) => (
    <Link className={cn(buttonVariants({ variant, size }), 'w-full', className)} {...props} />
);

export { ButtonLink, TextLink };
