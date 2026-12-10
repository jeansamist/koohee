import { AuthCard } from '@/components/auth/auth-card';
import { CameraPreview } from '@/components/media/camera-preview';
import { DeviceSelect } from '@/components/media/device-select';
import { MicLevel } from '@/components/media/mic-level';
import { StepIndicator } from '@/components/onboarding/step-indicator';
import { ButtonLink, TextLink } from '@/components/text-link';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { useMediaPreview } from '@/hooks/use-media-preview';
import { languageName } from '@/lib/languages';
import { Head } from '@inertiajs/react';
import { MicOffIcon, ShieldQuestionIcon } from 'lucide-react';

interface DevicesProps {
    /** The language the user speaks, from step 1. */
    language?: string;
    /** A language to preview the translation in. */
    targetLanguage?: string;
}

export default function Devices({ language, targetLanguage }: DevicesProps) {
    const media = useMediaPreview({ video: true });
    const spoken = languageName(language) ?? 'your language';
    const target = languageName(targetLanguage) ?? 'Spanish';

    return (
        <>
            <Head title="Check your audio and camera — Koohee" />
            <AuthCard
                width="xl"
                eyebrow={<StepIndicator step={2} />}
                title="Let's hear you."
                description={`Say a sentence in ${spoken}. Below, you'll see exactly what others will read.`}
                footer={<TextLink href="/onboarding/workspace">Skip the test</TextLink>}
            >
                {media.permission === 'denied' ? (
                    <Alert variant="destructive">
                        <MicOffIcon />
                        <AlertDescription>
                            Microphone access is blocked. Allow it in your browser settings, then refresh this page.
                        </AlertDescription>
                    </Alert>
                ) : media.permission !== 'granted' ? (
                    <Alert>
                        <ShieldQuestionIcon />
                        <AlertDescription className="flex flex-col items-start gap-3">
                            Koohee needs your microphone to translate you. Your browser will ask for permission.
                            <Button size="sm" disabled={media.permission === 'pending'} onClick={media.request}>
                                Allow microphone and camera
                            </Button>
                        </AlertDescription>
                    </Alert>
                ) : null}

                <div className="grid gap-6 md:grid-cols-[3fr_2fr]">
                    <div className="flex flex-col gap-4">
                        <CameraPreview stream={media.stream} />
                        <MicLevel stream={media.stream} />
                    </div>

                    <div className="flex flex-col gap-4">
                        <DeviceSelect
                            id="microphone"
                            label="Microphone"
                            options={media.devicesOf('audioinput')}
                            value={media.selected.audioinput}
                            onChange={(id) => media.select('audioinput', id)}
                        />
                        <DeviceSelect
                            id="camera"
                            label="Camera"
                            options={media.devicesOf('videoinput')}
                            value={media.selected.videoinput}
                            onChange={(id) => media.select('videoinput', id)}
                        />
                        <DeviceSelect
                            id="speakers"
                            label="Speakers"
                            options={media.devicesOf('audiooutput')}
                            value={media.selected.audiooutput}
                            onChange={(id) => media.select('audiooutput', id)}
                        />
                    </div>
                </div>

                <section className="flex flex-col gap-2 rounded-3xl border p-5" aria-live="polite">
                    <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        What a {target} speaker sees
                    </h2>
                    <p className="min-h-12 text-lg text-muted-foreground italic">
                        {media.permission === 'granted'
                            ? 'Start talking — the translation appears here.'
                            : 'Allow your microphone to see the live translation.'}
                    </p>
                </section>

                <ButtonLink href="/onboarding/workspace" className="sm:ml-auto sm:w-auto">
                    Sounds right
                </ButtonLink>
            </AuthCard>
        </>
    );
}
