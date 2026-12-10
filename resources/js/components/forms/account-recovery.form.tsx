import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { accountRecoverySchema, type AccountRecoverySchema } from '@/schemas/auth.schemas';

const AccountRecoveryForm = () => {
    const form = useAppForm<AccountRecoverySchema>({
        schema: accountRecoverySchema,
        defaultValues: { email: '', reason: '' },
        onSubmit: (values) => submit('post', '/auth/recovery', values),
    });

    return (
        <Form form={form}>
            <FormField
                name="email"
                type="email"
                label="Account email"
                placeholder="name@company.com"
                inputProps={{ autoComplete: 'email', autoFocus: true }}
            />
            <FormField name="reason" type="textarea" label="What happened? (optional)" />
            <SubmitButton>Start recovery</SubmitButton>
        </Form>
    );
};

export { AccountRecoveryForm };
