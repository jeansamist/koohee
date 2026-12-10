use laravel::auth::Auth;
use laravel::inertia;
use laravel::prelude::*;

use crate::http::validators::auth_validator::SignUpValidator;
use crate::models::User;
use crate::services::auth_service;

pub async fn sign_up(auth: Auth<User>, Valid(input): Valid<SignUpValidator>) -> laravel::Result<Redirect> {
    let user = auth_service::sign_up(&auth, &input).await?;
    inertia::flash("toast", format!("Welcome to Koohee, {}.", user.name))?;
    Ok(Redirect::to("/onboarding/languages"))
}
