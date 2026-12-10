import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { verifyEmailSchema, type VerifyEmailSchema } from '@/schemas/auth.schemas';

const VerifyEmailForm = () => {
    const form = useAppForm<VerifyEmailSchema>({
        schema: verifyEmailSchema,
        defaultValues: { code: '' },
        onSubmit: (values) => submit('post', '/auth/verify-email', values),
    });

    return (
        <Form form={form}>
            <FormField name="code" type="otp" label={<span className="sr-only">Confirmation code</span>} />
            <SubmitButton>Confirm</SubmitButton>
        </Form>
    );
};

export { VerifyEmailForm };
