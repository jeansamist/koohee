import { AuthCard } from '@/components/auth/auth-card';
import { GuestJoinForm } from '@/components/forms/guest-join.form';
import { MicLevel } from '@/components/media/mic-level';
import { TextLink } from '@/components/text-link';
import { useMediaPreview } from '@/hooks/use-media-preview';
import { Head } from '@inertiajs/react';
import { useEffect } from 'react';

interface JoinProps {
    meeting?: string;
    host?: string;
    /** `lobby` asks for a name; `waiting` once the host was told; `ended` when it's over. */
    state?: 'lobby' | 'waiting' | 'ended';
}

const WaitingRoom = () => {
    const { stream, request } = useMediaPreview({ video: false });
    useEffect(() => void request(), [request]);

    return (
        <AuthCard
            title="The host knows you're here."
            description="You'll be let in shortly. Meanwhile, check that your microphone picks you up."
        >
            <MicLevel stream={stream} />
        </AuthCard>
    );
};

export default function Join({ meeting = 'this meeting', host = 'the host', state = 'lobby' }: JoinProps) {
    return (
        <>
            <Head title={`Join "${meeting}" — Koohee`} />

            {state === 'ended' ? (
                <AuthCard
                    title="This meeting has ended."
                    description={`Ask ${host} for a new link if you still need to talk.`}
                />
            ) : state === 'waiting' ? (
                <WaitingRoom />
            ) : (
                <section className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12">
                    <GuestJoinForm
                        header={
                            <header className="flex flex-col gap-1">
                                <h1 className="text-2xl font-semibold tracking-tight">
                                    You're about to join {meeting}.
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Hosted by {host}. No account needed. Tell us your name and the language you'll
                                    speak.
                                </p>
                            </header>
                        }
                    />
                    <p className="text-center text-sm text-muted-foreground">
                        Have a Koohee account?{' '}
                        <TextLink href="/auth/sign-in">Join with it to keep this meeting in your history</TextLink>
                    </p>
                </section>
            )}
        </>
    );
}
