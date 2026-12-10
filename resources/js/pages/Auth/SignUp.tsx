import { SignUpForm } from "@/components/forms/sign-up.form";
import { SocialAuthButtons } from "@/components/social-auth-buttons";
import { FieldSeparator } from "@/components/ui/field";
import { Head } from "@inertiajs/react";
import {
  AudioLinesIcon,
  CaptionsIcon,
  LockIcon,
  ServerIcon,
} from "lucide-react";

const points = [
  {
    icon: AudioLinesIcon,
    text: "Every speaker translated as they talk, not after.",
  },
  {
    icon: CaptionsIcon,
    text: "Hear a translated voice, read subtitles, or both.",
  },
  {
    icon: ServerIcon,
    text: "Hosted on dedicated cloud infrastructure, built for low latency.",
  },
];

export default function SignUp() {
  return (
    <>
      <Head title="Get started with Koohee — Real-Time Multilingual Calls" />

      <section className="flex items-center justify-center px-6 py-12">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <header className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Get started with Koohee
            </h1>
            <p className="text-sm text-muted-foreground">
              Real-time multilingual calls.
            </p>
          </header>

          <SocialAuthButtons />
          <FieldSeparator>or use your email</FieldSeparator>
          <SignUpForm />
        </div>
      </section>
    </>
  );
}
