import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import {
    backupCodeChallengeSchema,
    twoFactorChallengeSchema,
    type BackupCodeChallengeSchema,
    type TwoFactorChallengeSchema,
} from '@/schemas/auth.schemas';

const trustLabel = 'Trust this device for 30 days';

const TwoFactorChallengeForm = () => {
    const form = useAppForm<TwoFactorChallengeSchema>({
        schema: twoFactorChallengeSchema,
        defaultValues: { code: '', trust_device: false },
        onSubmit: (values) => submit('post', '/auth/two-factor', values),
    });

    return (
        <Form form={form}>
            <FormField name="code" type="otp" label={<span className="sr-only">Verification code</span>} />
            <FormField name="trust_device" type="checkbox" label={trustLabel} />
            <SubmitButton>Verify</SubmitButton>
        </Form>
    );
};

const BackupCodeChallengeForm = () => {
    const form = useAppForm<BackupCodeChallengeSchema>({
        schema: backupCodeChallengeSchema,
        defaultValues: { backup_code: '', trust_device: false },
        onSubmit: (values) => submit('post', '/auth/two-factor', values),
    });

    return (
        <Form form={form}>
            <FormField
                name="backup_code"
                label="Backup code"
                placeholder="xxxx-xxxx"
                inputProps={{ autoComplete: 'one-time-code', autoFocus: true, className: 'font-mono' }}
            />
            <FormField name="trust_device" type="checkbox" label={trustLabel} />
            <SubmitButton>Verify</SubmitButton>
        </Form>
    );
};

export { BackupCodeChallengeForm, TwoFactorChallengeForm };
