import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { emailOnlySchema, type EmailOnlySchema } from '@/schemas/auth.schemas';

interface EmailOnlyFormProps {
    /** Where the email is posted. */
    action: string;
    label: string;
    submitLabel: string;
}

/** One email field and a button: password reset, single sign-on. */
const EmailOnlyForm = ({ action, label, submitLabel }: EmailOnlyFormProps) => {
    const form = useAppForm<EmailOnlySchema>({
        schema: emailOnlySchema,
        defaultValues: { email: '' },
        onSubmit: (values) => submit('post', action, values),
    });

    return (
        <Form form={form}>
            <FormField
                name="email"
                type="email"
                label={label}
                placeholder="name@company.com"
                inputProps={{ autoComplete: 'email', autoFocus: true }}
            />
            <SubmitButton>{submitLabel}</SubmitButton>
        </Form>
    );
};

export { EmailOnlyForm };
