import { PASSWORD_MIN_LENGTH } from '@/lib/validation';
import { cn } from '@/lib/utils';

const levels = [
    { label: 'Easy to guess', bar: 'bg-destructive', text: 'text-destructive' },
    { label: 'Getting there', bar: 'bg-amber-500', text: 'text-amber-600 dark:text-amber-400' },
    { label: 'Solid', bar: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' },
] as const;

/** Length matters most: a long phrase beats a short jumble. */
const strengthOf = (password: string): 0 | 1 | 2 => {
    if (password.length < PASSWORD_MIN_LENGTH) return 0;

    const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(password)).length;
    const words = password.trim().split(/\s+/).length;

    return password.length >= 16 || variety >= 3 || words >= 3 ? 2 : 1;
};

const PasswordStrength = ({ password }: { password: string }) => {
    if (!password) return null;

    const strength = strengthOf(password);
    const level = levels[strength];

    return (
        <div className="flex items-center gap-3" aria-live="polite">
            <div className="flex flex-1 gap-1">
                {levels.map((_, index) => (
                    <span
                        key={index}
                        className={cn(
                            'h-1 flex-1 rounded-full bg-muted transition-colors',
                            index <= strength && level.bar,
                        )}
                    />
                ))}
            </div>
            <span className={cn('text-xs font-medium', level.text)}>{level.label}</span>
        </div>
    );
};

export { PasswordStrength };
