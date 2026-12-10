export function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isTouchDevice() {
    return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse), (hover: none)').matches;
}
