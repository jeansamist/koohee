import { Field, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DeviceSelectProps {
    id: string;
    label: string;
    options: { value: string; label: string }[];
    /** Unset means the browser's default, which is listed first. */
    value?: string;
    onChange: (deviceId: string) => void;
}

const DeviceSelect = ({ id, label, options, value, onChange }: DeviceSelectProps) => (
    <Field>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <Select
            items={options}
            value={value ?? options[0]?.value ?? null}
            onValueChange={(next) => next && onChange(next)}
            disabled={options.length === 0}
        >
            <SelectTrigger id={id} className="w-full">
                <SelectValue placeholder="Allow access to choose" />
            </SelectTrigger>
            <SelectContent>
                {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    </Field>
);

export { DeviceSelect };
