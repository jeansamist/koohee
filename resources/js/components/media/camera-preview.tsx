import { cn } from '@/lib/utils';
import { VideoOffIcon } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

interface CameraPreviewProps {
    stream: MediaStream | null;
    cameraOn?: boolean;
    /** Shown over the video: name tag, toggles… */
    children?: ReactNode;
    className?: string;
}

/** The user's own camera, mirrored like a mirror would show it. */
const CameraPreview = ({ stream, cameraOn = true, children, className }: CameraPreviewProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const showVideo = Boolean(stream?.getVideoTracks().length) && cameraOn;

    useEffect(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
    }, [stream]);

    return (
        <div className={cn('relative aspect-video overflow-hidden rounded-3xl bg-muted', className)}>
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={cn('size-full -scale-x-100 object-cover', !showVideo && 'invisible')}
            />
            {showVideo ? null : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <VideoOffIcon className="size-8" />
                    <span className="text-sm">Camera is off</span>
                </div>
            )}
            {children}
        </div>
    );
};

export { CameraPreview };
