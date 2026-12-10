import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { PasswordStrength } from '@/components/password-strength';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { resetPasswordSchema, type ResetPasswordSchema } from '@/schemas/auth.schemas';
import { ShieldCheckIcon } from 'lucide-react';

interface ResetPasswordFormProps {
    /** From the reset link; proves the request came from the inbox. */
    token?: string;
    email?: string;
}

const ResetPasswordForm = ({ token, email }: ResetPasswordFormProps) => {
    const form = useAppForm<ResetPasswordSchema>({
        schema: resetPasswordSchema,
        defaultValues: { password: '', password_confirmation: '' },
        onSubmit: (values) =>
            submit('post', '/auth/reset-password', { ...values, token: token ?? '', email: email ?? '' }),
    });

    return (
        <Form form={form}>
            <FormField
                name="password"
                type="password"
                label="New password"
                description="At least 12 characters."
                inputProps={{ autoComplete: 'new-password', autoFocus: true }}
            >
                <PasswordStrength password={form.watch('password')} />
            </FormField>

            <FormField
                name="password_confirmation"
                type="password"
                label="Type it once more"
                inputProps={{ autoComplete: 'new-password' }}
            />

            <Alert>
                <ShieldCheckIcon />
                <AlertDescription>
                    Once saved, you'll be signed out of every other device. Anyone using an old session will need the
                    new password.
                </AlertDescription>
            </Alert>

            <SubmitButton>Save my new password</SubmitButton>
        </Form>
    );
};

export { ResetPasswordForm };
