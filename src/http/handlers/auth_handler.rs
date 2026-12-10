use laravel::auth::Auth;
use laravel::inertia;
use laravel::prelude::*;

use crate::http::validators::auth_validator::SignUp;
use crate::models::User;
use crate::services::{auth_service, user_service};

pub async fn sign_up(auth: Auth<User>, Valid(input): Valid<SignUp>) -> laravel::Result<Redirect> {
    let user = user_service::create(&input.name, &input.email, &input.password).await?;
    auth_service::sign_in(&auth, &user, false).await?;

    inertia::flash("toast", format!("Welcome to Koohee, {}.", user.name))?;

    Ok(Redirect::to("/onboarding/languages"))
}
