import { rules } from "@/lib/validation";
import { z } from "zod";

/**
 * Shapes the auth endpoints accept. One schema per request: the form validates
 * with it and the request is typed by it, so they cannot drift. Keys are
 * snake_case, as the Rust input structs expect.
 */

export const signUpSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "Tell us your first name.")
    .max(255, "Keep it under 255 characters."),
  last_name: z
    .string()
    .trim()
    .min(1, "Tell us your last name.")
    .max(255, "Keep it under 255 characters."),
  email: rules.email(),
  password: rules.newPassword(),
  terms: rules.accepted("Please accept the terms to continue."),
});
export type SignUpSchema = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
  email: rules.email(),
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean(),
});
export type SignInSchema = z.infer<typeof signInSchema>;

/** Asks for a one-time sign-in link, and for a password reset link. */
export const emailOnlySchema = z.object({
  email: rules.email(),
});
export type EmailOnlySchema = z.infer<typeof emailOnlySchema>;

export const verifyEmailSchema = z.object({
  code: rules.code(),
});
export type VerifyEmailSchema = z.infer<typeof verifyEmailSchema>;

export const resetPasswordSchema = z
  .object({
    password: rules.newPassword(),
    password_confirmation: z.string(),
  })
  .refine((values) => values.password === values.password_confirmation, {
    message: "The two passwords don't match yet.",
    path: ["password_confirmation"],
  });
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;

export const twoFactorChallengeSchema = z.object({
  code: rules.code(),
  trust_device: z.boolean(),
});
export type TwoFactorChallengeSchema = z.infer<typeof twoFactorChallengeSchema>;

export const backupCodeChallengeSchema = z.object({
  backup_code: z.string().trim().min(1, "Enter one of your backup codes."),
  trust_device: z.boolean(),
});
export type BackupCodeChallengeSchema = z.infer<
  typeof backupCodeChallengeSchema
>;

export const twoFactorSetupSchema = z.object({
  code: rules.code(),
});
export type TwoFactorSetupSchema = z.infer<typeof twoFactorSetupSchema>;

export const backupCodesSchema = z.object({
  stored: rules.accepted("Store your codes first, then tick this box."),
});
export type BackupCodesSchema = z.infer<typeof backupCodesSchema>;

export const accountRecoverySchema = z.object({
  email: rules.email(),
  reason: z.string().trim().max(2000, "Keep it under 2,000 characters."),
});
export type AccountRecoverySchema = z.infer<typeof accountRecoverySchema>;
