import { useCallback, useEffect, useRef, useState } from 'react';

type MediaPermission = 'idle' | 'pending' | 'granted' | 'denied' | 'unsupported';
type DeviceKind = 'audioinput' | 'videoinput' | 'audiooutput';

/**
 * The microphone (and camera) preview behind the device test and the guest
 * lobby. Nothing is requested until `request` runs, so the browser prompt
 * follows a click rather than landing on page load.
 */
const useMediaPreview = ({ video }: { video: boolean }) => {
    const [permission, setPermission] = useState<MediaPermission>('idle');
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
    const [selected, setSelected] = useState<Partial<Record<DeviceKind, string>>>({});
    const streamRef = useRef<MediaStream | null>(null);

    const request = useCallback(async () => {
        if (!navigator.mediaDevices?.getUserMedia) {
            setPermission('unsupported');
            return;
        }

        setPermission((current) => (current === 'granted' ? current : 'pending'));
        try {
            const next = await navigator.mediaDevices.getUserMedia({
                audio: selected.audioinput ? { deviceId: { exact: selected.audioinput } } : true,
                video: video ? (selected.videoinput ? { deviceId: { exact: selected.videoinput } } : true) : false,
            });

            streamRef.current?.getTracks().forEach((track) => track.stop());
            streamRef.current = next;
            setStream(next);
            setPermission('granted');
            // Labels are only filled in once permission is granted.
            setDevices(await navigator.mediaDevices.enumerateDevices());
        } catch {
            setPermission('denied');
        }
    }, [video, selected.audioinput, selected.videoinput]);

    // Switching device re-opens the stream on the new one.
    useEffect(() => {
        if (streamRef.current) void request();
    }, [request]);

    useEffect(() => () => streamRef.current?.getTracks().forEach((track) => track.stop()), []);

    const select = (kind: DeviceKind, deviceId: string) => setSelected((current) => ({ ...current, [kind]: deviceId }));

    /** Mutes or unmutes without dropping the stream, so the browser does not ask again. */
    const setEnabled = useCallback(
        (kind: 'audio' | 'video', enabled: boolean) => {
            const tracks = kind === 'audio' ? stream?.getAudioTracks() : stream?.getVideoTracks();
            tracks?.forEach((track) => (track.enabled = enabled));
        },
        [stream],
    );

    const devicesOf = (kind: DeviceKind) =>
        devices
            .filter((device) => device.kind === kind && device.deviceId)
            .map((device, index) => ({ value: device.deviceId, label: device.label || `Device ${index + 1}` }));

    return { permission, request, stream, devicesOf, selected, select, setEnabled };
};

export { useMediaPreview };
export type { DeviceKind, MediaPermission };
