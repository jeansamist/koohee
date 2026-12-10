import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { twoFactorSetupSchema, type TwoFactorSetupSchema } from '@/schemas/auth.schemas';

const TwoFactorSetupForm = () => {
    const form = useAppForm<TwoFactorSetupSchema>({
        schema: twoFactorSetupSchema,
        defaultValues: { code: '' },
        onSubmit: (values) => submit('post', '/auth/two-factor/setup', values),
    });

    return (
        <Form form={form}>
            <FormField name="code" type="otp" label={<span className="sr-only">Code from your app</span>} />
            <SubmitButton>Turn on protection</SubmitButton>
        </Form>
    );
};

export { TwoFactorSetupForm };
