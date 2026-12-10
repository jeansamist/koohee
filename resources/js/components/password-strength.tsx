import { Reveal } from '@/components/reveal';
import { PASSWORD_MIN_LENGTH } from '@/lib/validation';
import { cn } from '@/lib/utils';

const levels = [
    { label: 'Easy to guess', bar: 'bg-destructive', text: 'text-destructive' },
    { label: 'Getting there', bar: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
    { label: 'Solid', bar: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
] as const;

/** Length matters most: a long phrase beats a short jumble. -1 while empty. */
const strengthOf = (password: string): -1 | 0 | 1 | 2 => {
    if (!password) return -1;
    if (password.length < PASSWORD_MIN_LENGTH) return 0;

    const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(password)).length;
    const words = password.trim().split(/\s+/).length;

    return password.length >= 16 || variety >= 3 || words >= 3 ? 2 : 1;
};

/**
 * Opens as soon as its field takes focus (empty bars until the first key),
 * and folds away on blur only if nothing was typed. Lives inside a `FormField`,
 * whose `group/field` it watches for focus.
 */
const PasswordStrength = ({ password }: { password: string }) => {
    const strength = strengthOf(password);
    const level = strength === -1 ? null : levels[strength];

    return (
        <Reveal
            open={Boolean(password)}
            offset="-mt-3"
            // Also open while the field has focus, so the empty meter greets the first click.
            className="group-focus-within/field:mt-0 group-focus-within/field:grid-rows-[1fr] group-focus-within/field:opacity-100"
        >
            <div className="flex items-center gap-3 py-0.5" aria-live="polite">
                <div className="flex flex-1 gap-1">
                    {levels.map((_, index) => (
                        <span
                            key={index}
                            className={cn(
                                'h-1 flex-1 rounded-full bg-muted transition-colors duration-300',
                                level && index <= strength && level.bar,
                            )}
                        />
                    ))}
                </div>
                <span
                    className={cn(
                        'text-xs font-medium transition-colors duration-300',
                        level ? level.text : 'text-muted-foreground',
                    )}
                >
                    {level ? level.label : 'Start typing'}
                </span>
            </div>
        </Reveal>
    );
};

export { PasswordStrength };
