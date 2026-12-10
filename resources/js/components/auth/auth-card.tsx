import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

/** Wider columns only for pages that show a camera beside the form. */
const widths = { sm: 'max-w-sm', xl: 'max-w-5xl' } as const;

interface AuthCardProps {
    title: ReactNode;
    description?: ReactNode;
    /** A line above the title, such as a step indicator. */
    eyebrow?: ReactNode;
    width?: keyof typeof widths;
    children?: ReactNode;
    /** Muted links under the content. */
    footer?: ReactNode;
}

/** The column every auth, onboarding and status page sits in — the sign-up page's structure. */
const AuthCard = ({ title, description, eyebrow, width = 'sm', children, footer }: AuthCardProps) => (
    <section className="flex items-center justify-center px-6 py-12">
        <div className={cn('flex w-full flex-col gap-6', widths[width])}>
            <header className="flex flex-col gap-1">
                {eyebrow ? <div className="mb-3 text-sm text-muted-foreground">{eyebrow}</div> : null}
                <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
            </header>

            {children}

            {footer ? (
                <div className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground">
                    {footer}
                </div>
            ) : null}
        </div>
    </section>
);

export { AuthCard };
export type { AuthCardProps };
