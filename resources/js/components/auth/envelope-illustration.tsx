/** A quiet envelope with a letter peeking out, drawn in the theme's colours. */
const EnvelopeIllustration = () => (
    <svg viewBox="0 0 120 96" className="h-24 w-auto text-primary" aria-hidden>
        <rect x="30" y="8" width="60" height="50" rx="4" className="fill-background stroke-current" strokeWidth="2" />
        <path
            d="M40 22h40M40 31h40M40 40h24"
            className="stroke-current"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
        />
        <path
            d="M10 40l50 32 50-32v44a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z"
            className="fill-primary/10 stroke-current"
            strokeWidth="2"
            strokeLinejoin="round"
        />
        <path d="M10 84l38-26M110 84L72 58" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export { EnvelopeIllustration };
