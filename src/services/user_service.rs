use laravel::hash::Password;

use crate::models::User;
use crate::repositories::user_repository;

pub async fn create(name: &str, email: &str, password: &Password) -> laravel::Result<User> {
    user_repository::create(name.trim(), email.trim(), password).await
}
