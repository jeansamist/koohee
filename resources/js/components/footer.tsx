import { BackToTop, Wordmark } from '@/components/footer-parts';
import { Link } from '@inertiajs/react';

const columns = [
    {
        title: 'Product',
        links: [
            { label: 'How it works', href: '/how-it-works' },
            { label: 'Languages', href: '/languages' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'Security', href: '/security' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About', href: '/about' },
            { label: 'Careers', href: '/careers' },
            { label: 'Contact', href: '/contact' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Help center', href: '/help' },
            { label: 'Status', href: '/status' },
            { label: 'Changelog', href: '/changelog' },
        ],
    },
];

const legal = [
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
];

export function Footer() {
    return (
        // `dark` scopes the dark theme tokens to the footer, so it stays a dark band in both themes.
        <footer className="dark grain relative overflow-hidden bg-background text-foreground">
            <div className="blueprint">
                <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_2fr]">
                    <div className="flex flex-col gap-5">
                        <span className="font-display text-2xl font-extrabold tracking-tight">Koohee</span>
                        <p className="max-w-sm text-pretty text-muted-foreground">
                            Real-time multilingual calls. Everyone speaks their own language, everyone understands.
                        </p>
                    </div>

                    <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
                        {columns.map((column) => (
                            <div key={column.title} className="flex flex-col gap-4">
                                <h3 className="font-mono text-[0.68rem] font-semibold tracking-[0.18em] text-primary uppercase">
                                    {column.title}
                                </h3>
                                <ul className="flex flex-col gap-2.5 text-[0.92rem]">
                                    {column.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="link-draw text-foreground/80 hover:text-foreground"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-col pb-4 text-foreground/90">
                    <div className="overflow-hidden">
                        <Wordmark text="Talk in yours." />
                    </div>
                    <div className="overflow-hidden">
                        <Wordmark text="Heard in theirs." />
                    </div>
                </div>
            </div>

            <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-border px-5 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p>© {new Date().getFullYear()} Koohee. All rights reserved.</p>
                <div className="flex flex-wrap items-center gap-6">
                    {legal.map((link) => (
                        <Link key={link.href} href={link.href} className="link-draw hover:text-foreground">
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>

            <BackToTop />
        </footer>
    );
}
