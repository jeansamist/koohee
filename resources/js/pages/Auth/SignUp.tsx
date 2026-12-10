import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Head } from "@inertiajs/react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function SignUp() {
  return (
    <>
      <Head title="Koohee - Get started with Koohee — Real-Time Multilingual Call" />
      <div className="w-full h-full bg-background flex gap-6 p-6">
        <div className="flex-1 h-full bg-accent rounded-xl flex items-center justify-center p-6">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Talk in yours. Heard in theirs.</CardTitle>
              {/*<CardDescription>
                Create a Koohee account to continue.
              </CardDescription>*/}
            </CardHeader>
            <CardContent>
              <FieldSet>
                <FieldLegend>Profile</FieldLegend>
                <FieldDescription>
                  This appears on invoices and emails.
                </FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="name">Full name</FieldLabel>
                    <Input
                      id="name"
                      autoComplete="off"
                      placeholder="Evil Rabbit"
                    />
                    <FieldDescription>
                      This appears on invoices and emails.
                    </FieldDescription>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="username">Username</FieldLabel>
                    <Input id="username" autoComplete="off" aria-invalid />
                    <FieldError>Choose another username.</FieldError>
                  </Field>
                  <Field orientation="horizontal">
                    <Switch id="newsletter" />
                    <FieldLabel htmlFor="newsletter">
                      Subscribe to the newsletter
                    </FieldLabel>
                  </Field>
                </FieldGroup>
              </FieldSet>
            </CardContent>
          </Card>
        </div>
        <div className="max-w-4xl w-full h-full bg-background flex items-end p-6">
          <div className="w-full space-y-2">
            <h1 className="text-5xl font-semibold text-foreground">
              Speak freely. Koohee handles the language barrier.
            </h1>
            <p className="text-2xl font-medium text-muted-foreground leading-normal">
              Set up your account in under a minute. Your very first call can be
              translated live, in [40+] languages.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
