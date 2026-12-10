use laravel::hash::Password;

use crate::models::User;

#[laravel::input]
#[validate(anyone)]
pub struct SignUpValidator {
    #[validate(
        required.message("Tell us your name."),
        max_length(255).message("Keep it under 255 characters."),
    )]
    pub name: String,
    #[transform(lowercase)]
    #[validate(
        bail,
        required.message("That address looks incomplete. Check for a missing @ or domain."),
        email.message("That address looks incomplete. Check for a missing @ or domain."),
        unique(User::email)
            .message("This address is already linked to a Koohee account. Want to return to it instead?"),
    )]
    pub email: String,
    #[validate(
        required.message("Choose a password."),
        password(min = 12).message("12 characters minimum."),
    )]
    pub password: Password,
    #[validate(accepted.message("Please accept the terms to continue."))]
    pub terms: bool,
}
