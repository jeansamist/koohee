import { Form } from '@/components/form';
import { FormField } from '@/components/form-field';
import { SubmitButton } from '@/components/submit-button';
import { useAppForm } from '@/hooks/use-app-form';
import { languageOptions } from '@/lib/languages';
import { submit } from '@/lib/submit';
import { languagesSchema, type LanguagesSchema } from '@/schemas/onboarding.schemas';

const listeningOptions = [
    { value: 'voice', label: 'Translated voice', description: 'Each speaker, in your language.' },
    { value: 'subtitles', label: 'Subtitles', description: 'Original voices, translation on screen.' },
    { value: 'both', label: 'Both', description: 'Translated voice with subtitles underneath.' },
];

const OnboardingLanguagesForm = () => {
    const form = useAppForm<LanguagesSchema>({
        schema: languagesSchema,
        defaultValues: { speaks: '', understands: [], listening: 'voice', keep_voice: true },
        onSubmit: (values) => submit('post', '/onboarding/languages', values),
    });

    const speaks = form.watch('speaks');

    return (
        <Form form={form}>
            <div className="grid gap-7 md:grid-cols-2">
                <FormField
                    name="speaks"
                    type="select"
                    label="I speak"
                    placeholder="Search a language"
                    options={languageOptions}
                />

                <FormField
                    name="understands"
                    type="select"
                    multiple
                    label="I also understand"
                    description="We won't translate these unless you ask."
                    placeholder="Search a language"
                    // The language you speak is understood already.
                    options={languageOptions.filter((option) => option.value !== speaks)}
                />
            </div>

            <FormField
                name="listening"
                type="choice"
                columns={3}
                label="How do you want to hear the others?"
                options={listeningOptions}
            />

            <FormField
                name="keep_voice"
                type="switch"
                label="Keep my voice in translation"
                description="Others hear your translated words in a voice close to your own. You can turn this off at any time."
            />

            <SubmitButton className="w-full sm:ml-auto sm:w-auto">Continue</SubmitButton>
        </Form>
    );
};

export { OnboardingLanguagesForm };
