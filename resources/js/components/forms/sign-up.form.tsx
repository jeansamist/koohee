import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { PasswordStrength } from '@/components/password-strength';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { signUpSchema, type SignUpSchema } from '@/schemas/auth.schemas';
import { Link } from '@inertiajs/react';

const SignUpForm = () => {
    const form = useAppForm<SignUpSchema>({
        schema: signUpSchema,
        defaultValues: { name: '', email: '', password: '', terms: false },
        errorDisplay: 'input',
        onSubmit: (values) => submit('post', '/auth/sign-up', values),
    });

    const password = form.watch('password');

    return (
        <Form form={form}>
            <FormField
                name="name"
                label="Your name"
                placeholder="Amina Bello"
                description="This is how others will see you during calls."
                inputProps={{ autoComplete: 'name' }}
            />

            <FormField
                name="email"
                type="email"
                label="Work or personal email"
                placeholder="name@company.com"
                inputProps={{ autoComplete: 'email' }}
            />

            <FormField
                name="password"
                type="password"
                label="Choose a password"
                description="At least 12 characters. A short phrase is easier to remember than a jumble."
                inputProps={{ autoComplete: 'new-password' }}
            >
                <PasswordStrength password={password} />
            </FormField>

            <FormField
                name="terms"
                type="checkbox"
                label={
                    <span>
                        I agree to the{' '}
                        <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
                            Terms of Service
                        </Link>{' '}
                        and have read the{' '}
                        <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
                            Privacy Policy
                        </Link>
                        .
                    </span>
                }
            />

            <Button type="submit" size="lg" className="w-full" disabled={form.isSubmitting}>
                {form.isSubmitting ? <Spinner /> : null}
                Set up Koohee
            </Button>

            <p className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/auth/sign-in" className="font-medium text-foreground underline-offset-4 hover:underline">
                    Return to it
                </Link>
            </p>
        </Form>
    );
};

export { SignUpForm };
