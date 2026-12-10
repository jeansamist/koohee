import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { useFormDisplay } from '@/hooks/use-app-form';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { useController, useFormContext } from 'react-hook-form';

/** Every control `FormField` knows how to render. */
type FormFieldType = 'text' | 'email' | 'password' | 'checkbox';

interface FormFieldProps {
    /** Path in the form values. */
    name: string;
    /** Decides the control. Defaults to a plain text input. */
    type?: FormFieldType;
    label?: ReactNode;
    /** Helper text under the control. */
    description?: ReactNode;
    placeholder?: string;
    disabled?: boolean;
    /** Passed straight to the underlying `Input` (autocomplete, length…). */
    inputProps?: Partial<ComponentProps<typeof Input>>;
    /** Rendered between the control and the helper — a strength meter, say. */
    children?: ReactNode;
    className?: string;
}

/** A password input with an eye to reveal what was typed. */
const PasswordInput = (props: Omit<ComponentProps<typeof InputGroupInput>, 'type'>) => {
    const [visible, setVisible] = useState(false);

    return (
        <InputGroup>
            <InputGroupInput {...props} type={visible ? 'text' : 'password'} />
            <InputGroupAddon align="inline-end">
                <InputGroupButton
                    size="icon-xs"
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    aria-pressed={visible}
                    onClick={() => setVisible((shown) => !shown)}
                >
                    {visible ? <EyeOffIcon /> : <EyeIcon />}
                </InputGroupButton>
            </InputGroupAddon>
        </InputGroup>
    );
};

/**
 * A label, the right control for `type`, and the error underneath — bound to
 * the surrounding `Form` by `name`. Pages never touch the controls directly.
 */
const FormField = ({
    name,
    type = 'text',
    label,
    description,
    placeholder,
    disabled,
    inputProps,
    children,
    className,
}: FormFieldProps) => {
    const { control } = useFormContext();
    const display = useFormDisplay();
    const { field, fieldState } = useController({ name, control, disabled });

    const invalid = Boolean(fieldState.error);
    // The border always reacts; the message only when the form displays errors
    // at the field.
    const message = display === 'input' ? fieldState.error?.message : undefined;
    const id = `field-${name}`;

    if (type === 'checkbox') {
        return (
            <Field orientation="horizontal" data-invalid={invalid} className={className}>
                <Checkbox
                    id={id}
                    name={field.name}
                    checked={Boolean(field.value)}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                    disabled={field.disabled}
                    aria-invalid={invalid}
                />
                <FieldContent>
                    <FieldLabel htmlFor={id} className="font-normal">
                        {label}
                    </FieldLabel>
                    {description ? <FieldDescription>{description}</FieldDescription> : null}
                    {message ? <FieldError>{message}</FieldError> : null}
                </FieldContent>
            </Field>
        );
    }

    return (
        <Field data-invalid={invalid} className={className}>
            {label ? <FieldLabel htmlFor={id}>{label}</FieldLabel> : null}
            {type === 'password' ? (
                <PasswordInput
                    {...inputProps}
                    {...field}
                    id={id}
                    value={(field.value as string | undefined) ?? ''}
                    placeholder={placeholder}
                    aria-invalid={invalid}
                />
            ) : (
                <Input
                    {...inputProps}
                    {...field}
                    id={id}
                    type={type}
                    value={(field.value as string | undefined) ?? ''}
                    placeholder={placeholder}
                    aria-invalid={invalid}
                />
            )}
            {children}
            {description ? <FieldDescription>{description}</FieldDescription> : null}
            {message ? <FieldError>{message}</FieldError> : null}
        </Field>
    );
};

export { FormField };
export type { FormFieldProps, FormFieldType };
