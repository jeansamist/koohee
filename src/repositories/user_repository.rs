use laravel::hash::Password;
use laravel::model::create;

use crate::models::User;

pub async fn create(name: &str, email: &str, password: &Password) -> laravel::Result<User> {
    create!(User { name, email, password }).await
}
