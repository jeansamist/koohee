import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { backupCodesSchema, type BackupCodesSchema } from '@/schemas/auth.schemas';

const BackupCodesForm = () => {
    const form = useAppForm<BackupCodesSchema>({
        schema: backupCodesSchema,
        defaultValues: { stored: false },
        onSubmit: (values) => submit('post', '/auth/two-factor/backup-codes', values),
    });

    return (
        <Form form={form}>
            <FormField name="stored" type="checkbox" label="I've stored these codes somewhere secure" />
            <SubmitButton>Finish setup</SubmitButton>
        </Form>
    );
};

export { BackupCodesForm };
