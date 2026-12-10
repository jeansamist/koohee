import { cn } from '@/lib/utils';

/** "Step 1 of 3" with a bar per step. */
const StepIndicator = ({ step, total = 3 }: { step: number; total?: number }) => (
    <div className="flex flex-col gap-2">
        <span>
            Step {step} of {total}
        </span>
        <div className="flex gap-1.5" aria-hidden>
            {Array.from({ length: total }, (_, index) => (
                <span key={index} className={cn('h-1 flex-1 rounded-full', index < step ? 'bg-primary' : 'bg-muted')} />
            ))}
        </div>
    </div>
);

export { StepIndicator };
