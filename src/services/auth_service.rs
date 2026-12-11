use crate::http::validators::auth_validator::SignUpValidator;
use crate::models::User;
use crate::services::user_service;
use laravel::auth::Auth;
use laravel::mail;

pub async fn sign_in(auth: &Auth<User>, user: &User, remember: bool) -> laravel::Result<()> {
    auth.login(user).remember(remember).await
}

pub async fn sign_up(auth: &Auth<User>, data: &SignUpValidator) -> laravel::Result<User> {
    let user = user_service::create(&data.name, &data.email, &data.password).await?;
    mail::to(&user.email)
        .queue(crate::mail::OtpVerification::new(123456)?)
        .await?;
    sign_in(auth, &user, false).await?;
    Ok(user)
}
