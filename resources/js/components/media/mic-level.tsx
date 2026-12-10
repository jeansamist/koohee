import { cn } from '@/lib/utils';
import { MicIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';

/**
 * A live bar following the microphone's loudness. It writes the width straight
 * to the DOM every frame instead of going through React state.
 */
const MicLevel = ({ stream, className }: { stream: MediaStream | null; className?: string }) => {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!stream?.getAudioTracks().length) return;

        const context = new AudioContext();
        const analyser = context.createAnalyser();
        analyser.fftSize = 512;
        context.createMediaStreamSource(stream).connect(analyser);
        const samples = new Uint8Array(analyser.fftSize);
        let raf = 0;

        const tick = () => {
            analyser.getByteTimeDomainData(samples);
            let sum = 0;
            for (const sample of samples) sum += ((sample - 128) / 128) ** 2;
            const level = Math.min(1, Math.sqrt(sum / samples.length) * 4);
            if (barRef.current) barRef.current.style.width = `${Math.round(level * 100)}%`;
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(raf);
            void context.close();
        };
    }, [stream]);

    return (
        <div className={cn('flex items-center gap-3', className)}>
            <MicIcon className="size-4 shrink-0 text-muted-foreground" />
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted" role="presentation">
                <div ref={barRef} className="h-full w-0 rounded-full bg-primary transition-[width] duration-75" />
            </div>
        </div>
    );
};

export { MicLevel };
