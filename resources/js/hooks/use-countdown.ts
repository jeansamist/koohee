import { useCallback, useEffect, useState } from 'react';

/** Seconds left before something may happen again; `restart` starts over. */
const useCountdown = (seconds: number) => {
    const [left, setLeft] = useState(seconds);

    useEffect(() => {
        if (left <= 0) return;

        const timer = window.setTimeout(() => setLeft((current) => current - 1), 1000);

        return () => window.clearTimeout(timer);
    }, [left]);

    const restart = useCallback(() => setLeft(seconds), [seconds]);

    return { left, done: left <= 0, restart };
};

/** 75 → "1:15". */
const formatCountdown = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export { formatCountdown, useCountdown };
