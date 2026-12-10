use crate::http::handlers::{auth_handler, welcome_handler};
use laravel::prelude::*;

pub fn routes(route: &mut Router) {
    route.get("/", welcome_handler::show);
    route.prefix("/auth").group(|route| {
        route.inertia("sign-up", "Auth/SignUp");
        route.post("sign-up", auth_handler::sign_up);
        route.inertia("sign-in", "Auth/SignIn");
        route.inertia("verify-email", "Auth/VerifyEmail");
        route.inertia("magic-link", "Auth/MagicLinkSent");
        route.inertia("forgot-password", "Auth/ForgotPassword");
        route.inertia("reset-password", "Auth/ResetPassword");
        route.inertia("reset-password/done", "Auth/PasswordUpdated");
        route.inertia("two-factor", "Auth/TwoFactorChallenge");
        route.inertia("two-factor/setup", "Auth/TwoFactorSetup");
        route.inertia("two-factor/backup-codes", "Auth/BackupCodes");
        route.inertia("recovery", "Auth/AccountRecovery");
        route.inertia("sso", "Auth/SingleSignOn");
        route.inertia("session-expired", "Auth/SessionExpired");
        route.inertia("paused", "Auth/SignInPaused");
        route.inertia("link-expired", "Auth/LinkExpired");
        route.inertia("signed-out", "Auth/SignedOut");
    });
    route.prefix("/onboarding").group(|route| {
        route.inertia("languages", "Onboarding/Languages");
        route.inertia("devices", "Onboarding/Devices");
        route.inertia("workspace", "Onboarding/Workspace");
    });
    route.inertia("/invitations/{token}", "Invitations/Show");
    route.inertia("/meetings/{meeting}/join", "Meetings/Join");

    route.fallback(async || laravel::abort(404));
}
