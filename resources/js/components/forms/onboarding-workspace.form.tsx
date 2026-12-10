import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { submit } from '@/lib/submit';
import { workspaceSchema, type WorkspaceSchema } from '@/schemas/onboarding.schemas';

const kindOptions = [
    {
        value: 'team',
        label: 'My team or company',
        description: 'Create a shared space for colleagues, meetings and contacts.',
    },
    { value: 'personal', label: 'Just me', description: 'Personal calls, clients, friends abroad.' },
];

const OnboardingWorkspaceForm = () => {
    const form = useAppForm<WorkspaceSchema>({
        schema: workspaceSchema,
        defaultValues: { kind: 'team', name: '' },
        onSubmit: (values) => submit('post', '/onboarding/workspace', values),
    });

    return (
        <Form form={form}>
            <FormField
                name="kind"
                type="choice"
                columns={2}
                label={<span className="sr-only">Workspace type</span>}
                options={kindOptions}
            />

            {form.watch('kind') === 'team' ? (
                <FormField name="name" label="Workspace name" placeholder="Acme Logistics" className="sm:max-w-sm" />
            ) : null}

            <SubmitButton className="w-full sm:ml-auto sm:w-auto">Open Koohee</SubmitButton>
        </Form>
    );
};

export { OnboardingWorkspaceForm };
