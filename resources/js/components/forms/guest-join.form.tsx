import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { CameraPreview } from '@/components/media/camera-preview';
import { SubmitButton } from '@/components/submit-button';
import { Button } from '@/components/ui/button';
import { useAppForm } from '@/hooks/use-app-form';
import { useMediaPreview } from '@/hooks/use-media-preview';
import { languageOptions } from '@/lib/languages';
import { submit } from '@/lib/submit';
import { cn } from '@/lib/utils';
import { guestJoinSchema, type GuestJoinSchema } from '@/schemas/meeting.schemas';
import { usePage } from '@inertiajs/react';
import { MicIcon, MicOffIcon, VideoIcon, VideoOffIcon } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

/** The guest lobby: camera on the left, the shortest possible form on the right. */
const GuestJoinForm = ({ header }: { header: ReactNode }) => {
    const path = usePage().url.split('?')[0];
    const media = useMediaPreview({ video: true });
    const form = useAppForm<GuestJoinSchema>({
        schema: guestJoinSchema,
        defaultValues: { name: '', language: '', microphone: true, camera: true },
        onSubmit: (values) => submit('post', path, values),
    });

    const microphone = form.watch('microphone');
    const camera = form.watch('camera');

    // A lobby is expected to show you straight away: ask on arrival.
    const { request, setEnabled } = media;
    useEffect(() => void request(), [request]);
    useEffect(() => setEnabled('audio', microphone), [setEnabled, microphone]);
    useEffect(() => setEnabled('video', camera), [setEnabled, camera]);

    const toggles = [
        { name: 'microphone' as const, on: microphone, label: 'microphone', OnIcon: MicIcon, OffIcon: MicOffIcon },
        { name: 'camera' as const, on: camera, label: 'camera', OnIcon: VideoIcon, OffIcon: VideoOffIcon },
    ];

    return (
        <div className="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
            <CameraPreview stream={media.stream} cameraOn={camera}>
                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3">
                    {toggles.map(({ name, on, label, OnIcon, OffIcon }) => (
                        <Button
                            key={name}
                            type="button"
                            size="icon-lg"
                            variant={on ? 'secondary' : 'destructive'}
                            aria-label={on ? `Turn ${label} off` : `Turn ${label} on`}
                            aria-pressed={on}
                            className={cn('shadow-lg', !on && 'bg-destructive text-white hover:bg-destructive/90')}
                            onClick={() => form.setValue(name, !on)}
                        >
                            {on ? <OnIcon /> : <OffIcon />}
                        </Button>
                    ))}
                </div>
            </CameraPreview>

            <div className="flex flex-col gap-6">
                {header}
                <Form form={form}>
                    <FormField
                        name="name"
                        label="Name shown to others"
                        inputProps={{ autoComplete: 'name', autoFocus: true }}
                    />
                    <FormField
                        name="language"
                        type="select"
                        label="I'll be speaking"
                        description="Everyone else will hear you in their own language."
                        placeholder="Search a language"
                        options={languageOptions}
                    />
                    <div className="flex flex-col gap-3">
                        <FormField name="microphone" type="switch" label="Microphone on" />
                        <FormField name="camera" type="switch" label="Camera on" />
                    </div>
                    <SubmitButton>Join the call</SubmitButton>
                </Form>
            </div>
        </div>
    );
};

export { GuestJoinForm };
