import { isTouchDevice, prefersReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { ArrowUpIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/**
 * A line of text spanning the full width of its parent. The font size is
 * fitted to the width, then each letter gets a fixed-width slot so the weight
 * animation (cursor distance, slow wave on touch) never changes the overall width.
 */
export function Wordmark({ text, className }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);

    // Fit to the full width (re-run on resize and once fonts are loaded).
    useEffect(() => {
        const root = ref.current;
        const parent = root?.parentElement;
        if (!root || !parent) return;

        const letters = Array.from(root.querySelectorAll<HTMLSpanElement>('[data-l]'));
        const fit = () => {
            const target = parent.clientWidth;
            let size = 100;
            // Two passes: the second corrects sub-pixel rounding of the locked slots.
            for (let pass = 0; pass < 2; pass++) {
                letters.forEach((el) => (el.style.width = ''));
                root.style.fontSize = `${size}px`;
                const natural = root.getBoundingClientRect().width;
                if (!natural) return;
                size = (size * target) / natural;
                root.style.fontSize = `${size}px`;
                // Lock each letter's slot at the base weight.
                letters.forEach((el) => (el.style.width = `${el.getBoundingClientRect().width}px`));
                size = (size * target) / root.getBoundingClientRect().width;
            }
            root.style.fontSize = `${size}px`;
        };

        fit();
        document.fonts?.ready.then(fit).catch(() => {});
        const observer = new ResizeObserver(fit);
        observer.observe(parent);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const root = ref.current;
        if (!root || prefersReducedMotion()) return;

        const letters = Array.from(root.querySelectorAll<HTMLSpanElement>('[data-l]'));
        const auto = isTouchDevice();
        let raf = 0;
        let pointer: { x: number; y: number } | null = null;
        let visible = false;

        const loop = (time: number) => {
            raf = 0;
            if (!visible) return;

            const rects = letters.map((el) => el.getBoundingClientRect());
            letters.forEach((el, i) => {
                let k: number;
                if (auto || !pointer) {
                    k = (Math.sin(time / 900 - i * 0.45) + 1) / 2;
                    k = auto ? k : k * 0.35;
                } else {
                    const rect = rects[i];
                    const distance = Math.hypot(
                        pointer.x - (rect.left + rect.width / 2),
                        pointer.y - (rect.top + rect.height / 2),
                    );
                    k = Math.max(0, 1 - distance / 420);
                }
                // Heavier letters get narrower so they stay inside their slot.
                el.style.fontVariationSettings = `"wght" ${Math.round(250 + k * 650)}, "wdth" ${Math.round(100 - k * 30)}`;
                el.style.color = k > 0.7 ? 'var(--primary)' : '';
            });
            raf = requestAnimationFrame(loop);
        };

        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !raf) raf = requestAnimationFrame(loop);
        });
        io.observe(root);

        const move = (event: PointerEvent) => (pointer = { x: event.clientX, y: event.clientY });
        const leave = () => (pointer = null);
        window.addEventListener('pointermove', move, { passive: true });
        document.addEventListener('pointerleave', leave);

        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener('pointermove', move);
            document.removeEventListener('pointerleave', leave);
        };
    }, []);

    return (
        <p
            ref={ref}
            aria-label={text}
            className={cn('w-max font-display text-[12vw] leading-[0.85] whitespace-nowrap select-none', className)}
        >
            {text.split('').map((char, i) => (
                <span
                    key={i}
                    aria-hidden
                    data-l
                    className="inline-block text-center transition-colors duration-300"
                    style={{ fontVariationSettings: '"wght" 250, "wdth" 100' }}
                >
                    {char === ' ' ? ' ' : char}
                </span>
            ))}
        </p>
    );
}

/**
 * Round button with a ring showing scroll progress. Follows the scroll area it
 * sits in (the app layout scrolls inside one), or the window when there is none.
 */
export function BackToTop() {
    const ref = useRef<HTMLButtonElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const area = ref.current?.closest<HTMLElement>('[data-slot="scroll-area-viewport"]') ?? null;
        const target: HTMLElement | Window = area ?? window;
        let raf = 0;

        const update = () => {
            raf = 0;
            const top = area ? area.scrollTop : window.scrollY;
            const max = area
                ? area.scrollHeight - area.clientHeight
                : document.documentElement.scrollHeight - window.innerHeight;
            setProgress(max > 0 ? top / max : 0);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        target.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            cancelAnimationFrame(raf);
            target.removeEventListener('scroll', onScroll);
        };
    }, []);

    const scrollToTop = () => {
        const area = ref.current?.closest('[data-slot="scroll-area-viewport"]') ?? window;
        area.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    };

    const circumference = 2 * Math.PI * 22;

    return (
        <button
            ref={ref}
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
            className={cn(
                'fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-[opacity,translate] duration-500 hover:bg-primary/90 sm:right-8 sm:bottom-8',
                progress > 0.08 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
            )}
        >
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth="2" />
                <circle
                    cx="24"
                    cy="24"
                    r="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - progress)}
                />
            </svg>
            <ArrowUpIcon className="size-[18px]" />
        </button>
    );
}
