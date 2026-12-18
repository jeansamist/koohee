use std::sync::Arc;

use crate::models::User;
use crate::services::email_service::EmailService;
use crate::services::user_service::CreateUserData;
use crate::{http::validators::auth_validator::SignUpValidator, services::user_service::UserService};
use laravel::auth::Auth;

use laravel::container::{Inject, singleton};
pub struct AuthService {
    user_service: Arc<UserService>,
    email_service: Arc<EmailService>,
}
impl AuthService {
    pub async fn sign_in(&self, auth: &Auth<User>, user: &User, remember: bool) -> laravel::Result<()> {
        auth.login(user).remember(remember).await
    }

    pub async fn sign_up(&self, auth: &Auth<User>, data: &SignUpValidator) -> laravel::Result<User> {
        let payload = CreateUserData {
            first_name: data.first_name.to_owned(),
            last_name: data.last_name.to_owned(),
            email: data.email.to_owned(),
            password: data.password.to_owned(),
        };
        let user = self.user_service.create_user(&payload).await?;
        self.email_service.send_otp_email(&user).await?;
        self.sign_in(auth, &user, false).await?;
        Ok(user)
    }
}
#[singleton]
async fn auth_service(
    user_service: Inject<UserService>,
    email_service: Inject<EmailService>,
) -> laravel::Result<AuthService> {
    Ok(AuthService {
        user_service: user_service.into(),
        email_service: email_service.into(),
    })
}
