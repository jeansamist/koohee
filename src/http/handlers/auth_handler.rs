use laravel::auth::Auth;
use laravel::inertia;
use laravel::prelude::*;

use crate::http::validators::auth_validator::SignUpValidator;
use crate::models::User;
use crate::services::auth_service::AuthService;

pub async fn sign_up(
    auth_service: Inject<AuthService>,
    auth: Auth<User>,
    Valid(input): Valid<SignUpValidator>,
) -> laravel::Result<Redirect> {
    let user = auth_service.sign_up(&auth, &input).await?;
    inertia::flash("toast", format!("Welcome to Koohee, {}.", user.first_name))?;
    Ok(Redirect::to("/onboarding/languages"))
}
