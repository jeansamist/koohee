import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { FieldError, FieldGroup } from '@/components/ui/field';
import { FormDisplayProvider, type AppForm } from '@/hooks/use-app-form';
import type { ReactNode } from 'react';
import { FormProvider, type FieldValues } from 'react-hook-form';

interface FormProps<TValues extends FieldValues> {
    form: AppForm<TValues>;
    children: ReactNode;
    /** Title of the alert, when the form displays errors that way. */
    errorTitle?: string;
    className?: string;
}

/**
 * Binds fields to a form and renders whatever the chosen `errorDisplay` needs:
 * the message line, or the alert. Buttons stay the caller's job — give one
 * `type="submit"`.
 */
const Form = <TValues extends FieldValues>({
    form,
    children,
    errorTitle = 'Something went wrong',
    className,
}: FormProps<TValues>) => (
    <FormProvider {...form}>
        <FormDisplayProvider display={form.errorDisplay}>
            <form onSubmit={form.submit} noValidate className={className}>
                <FieldGroup>
                    {children}

                    {form.errorDisplay === 'message' && form.formError ? (
                        <FieldError>{form.formError}</FieldError>
                    ) : null}
                </FieldGroup>
            </form>

            <AlertDialog
                open={form.errorDisplay === 'alert' && Boolean(form.formError)}
                onOpenChange={(open) => !open && form.dismissError()}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{errorTitle}</AlertDialogTitle>
                        <AlertDialogDescription>{form.formError}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={form.dismissError}>OK</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </FormDisplayProvider>
    </FormProvider>
);

export { Form };
export type { FormProps };
