import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { RevealError } from '@/components/reveal';
import { SubmitButton } from '@/components/submit-button';
import { TextLink } from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useAppForm } from '@/hooks/use-app-form';
import { toFormErrors } from '@/lib/form-errors';
import { submit } from '@/lib/submit';
import { emailOnlySchema, signInSchema, type EmailOnlySchema, type SignInSchema } from '@/schemas/auth.schemas';
import { MailIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const stepEnter = 'animate-in fade-in-0 slide-in-from-right-4 duration-300 motion-reduce:animate-none';

/** Step 1: who is signing in. Nothing is sent yet. */
const EmailStep = ({ email, onNext }: { email: string; onNext: (email: string) => void }) => {
    const form = useAppForm<EmailOnlySchema>({
        schema: emailOnlySchema,
        defaultValues: { email },
        onSubmit: (values) => onNext(values.email),
    });

    return (
        <Form form={form} className={stepEnter}>
            <FormField
                name="email"
                type="email"
                label="Email"
                placeholder="name@company.com"
                inputProps={{ autoComplete: 'username', autoFocus: true }}
            />
            <SubmitButton>Continue</SubmitButton>
        </Form>
    );
};

/** Step 2: the password — or a one-time link to the address from step 1. */
const PasswordStep = ({ email, onChangeEmail }: { email: string; onChangeEmail: () => void }) => {
    const [sendingLink, setSendingLink] = useState(false);
    const form = useAppForm<SignInSchema>({
        schema: signInSchema,
        defaultValues: { email, password: '', remember: false },
        onSubmit: (values) => submit('post', '/auth/sign-in', values),
    });

    const sendMagicLink = async () => {
        setSendingLink(true);
        try {
            await submit('post', '/auth/magic-link', { email });
        } catch (error) {
            const { fields, message } = toFormErrors(error);
            const text = fields.email ?? message;
            if (text) toast.error(text);
        } finally {
            setSendingLink(false);
        }
    };

    // The server reports wrong credentials on `email`, which has no input on this step.
    const emailError = form.formState.errors.email?.message;

    return (
        <Form form={form} className={stepEnter}>
            <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2 rounded-4xl bg-muted py-1.5 pr-1.5 pl-4">
                    <span className="min-w-0 truncate text-sm font-medium">{email}</span>
                    <Button type="button" variant="ghost" size="sm" onClick={onChangeEmail}>
                        Change
                    </Button>
                </div>
                {/* Lets password managers pair the password with the account. */}
                <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
                <RevealError message={emailError} offset="-mt-1" />
            </div>

            <FormField
                name="password"
                type="password"
                label="Password"
                labelAction={<TextLink href="/auth/forgot-password">Forgot it?</TextLink>}
                inputProps={{ autoComplete: 'current-password', autoFocus: true }}
            />

            <FormField name="remember" type="checkbox" label="Keep me signed in on this device" />

            <div className="flex flex-col gap-2">
                <SubmitButton disabled={sendingLink}>Enter Koohee</SubmitButton>
                <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={form.isSubmitting || sendingLink}
                    onClick={sendMagicLink}
                >
                    {sendingLink ? <Spinner /> : <MailIcon />}
                    Send me a one-time link instead
                </Button>
            </div>
        </Form>
    );
};

/** Sign-in in two steps: the email first, then how to prove it's yours. */
const SignInForm = () => {
    const [email, setEmail] = useState('');
    const [step, setStep] = useState<'email' | 'password'>('email');

    return step === 'email' ? (
        <EmailStep
            email={email}
            onNext={(next) => {
                setEmail(next);
                setStep('password');
            }}
        />
    ) : (
        <PasswordStep email={email} onChangeEmail={() => setStep('email')} />
    );
};

export { SignInForm };
