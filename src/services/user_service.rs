use laravel::hash::Password;
use laravel::validation::invalid;

use crate::models::User;
use crate::repositories::user_repository;

pub async fn create(name: &str, email: &str, password: &Password) -> laravel::Result<User> {
    let email = normalize_email(email);

    if email_exists(&email).await? {
        invalid!(email => "This address is already linked to a Koohee account. Want to return to it instead?");
    }

    user_repository::create(name.trim(), &email, password).await
}

pub async fn find_by_email(email: &str) -> laravel::Result<Option<User>> {
    user_repository::find_by(User::email, normalize_email(email)).await
}

pub async fn email_exists(email: &str) -> laravel::Result<bool> {
    user_repository::exists_by(User::email, normalize_email(email)).await
}

pub async fn update_profile(user: &mut User, name: &str, email: &str) -> laravel::Result<()> {
    let (name, email) = (name.trim().to_owned(), normalize_email(email));

    user_repository::update(user, |changes| changes.set(User::name, name).set(User::email, email)).await
}

pub async fn update_password(user: &mut User, password: &Password) -> laravel::Result<()> {
    let password = password.clone();

    user_repository::update(user, |changes| changes.set(User::password, password)).await
}

pub async fn mark_email_verified(user: &mut User) -> laravel::Result<()> {
    user_repository::update(user, |changes| changes.set(User::email_verified_at, laravel::now())).await
}

/// Emails are stored lowercased, so lookups must match that.
fn normalize_email(email: &str) -> String {
    email.trim().to_lowercase()
}
