use laravel::auth::Auth;

use crate::models::User;

pub async fn sign_in(auth: &Auth<User>, user: &User, remember: bool) -> laravel::Result<()> {
    auth.login(user).remember(remember).await
}
